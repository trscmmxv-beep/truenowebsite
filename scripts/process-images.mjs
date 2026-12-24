// Spec 7.5 — resizes assets-src/ photos to 1600px/1200px/800px AVIF+WebP+JPEG,
// generates a blur placeholder per image, and writes content/images.json.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const projectRoot = path.resolve(import.meta.dirname, "..");
const assetsDir = path.join(projectRoot, "assets-src");
const outputDir = path.join(projectRoot, "public", "images");
const manifestPath = path.join(projectRoot, "content", "images.json");

// logos/ is imported directly by Logo.tsx and kept lossless — it never
// goes through this photo pipeline (JPEG output would drop its transparency).
const SKIP_TOP_LEVEL_DIRS = new Set(["logos"]);
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);
const WIDTHS = [1600, 1200, 800];
const MAX_BYTES = 200 * 1024;

// Steps quality down from `start` until the encode fits MAX_BYTES or hits `floor`,
// so busy/high-detail photos get only as much compression as they actually need.
async function encodeUnderLimit(pipeline, encode, start, floor, step) {
  let quality = start;
  let result = await encode(pipeline.clone(), quality);
  while (result.data.length > MAX_BYTES && quality > floor) {
    quality -= step;
    result = await encode(pipeline.clone(), quality);
  }
  return result;
}

async function findSourceImages(dir, isTopLevel = true) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (isTopLevel && SKIP_TOP_LEVEL_DIRS.has(entry.name)) continue;
      files.push(...(await findSourceImages(path.join(dir, entry.name), false)));
    } else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(path.join(dir, entry.name));
    }
  }
  return files;
}

function slugify(relativePath) {
  return relativePath
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function processImage(file) {
  const relative = path.relative(assetsDir, file);
  const slug = slugify(relative);
  const sourceBuffer = await readFile(file);
  // .rotate() with no args bakes in EXIF orientation — phone photos are often
  // stored sideways with a rotation tag, which gets stripped on re-encode otherwise.
  const source = sharp(sourceBuffer).rotate();

  const blurBuffer = await source
    .clone()
    .resize({ width: 20 })
    .jpeg({ quality: 40 })
    .toBuffer();

  const formats = { avif: [], webp: [], jpeg: [] };
  let naturalWidth = 0;
  let naturalHeight = 0;
  let outputBytes = 0;
  const oversized = [];

  for (const width of WIDTHS) {
    const resized = source.clone().resize({ width, withoutEnlargement: true });

    const [avif, webp, jpeg] = await Promise.all([
      encodeUnderLimit(resized, (p, q) => p.avif({ quality: q, effort: 6 }).toBuffer({ resolveWithObject: true }), 50, 28, 6),
      encodeUnderLimit(resized, (p, q) => p.webp({ quality: q, smartSubsample: true, effort: 6 }).toBuffer({ resolveWithObject: true }), 75, 20, 4),
      encodeUnderLimit(resized, (p, q) => p.jpeg({ quality: q, mozjpeg: true }).toBuffer({ resolveWithObject: true }), 75, 24, 4),
    ]);

    if (width === WIDTHS[0]) {
      naturalWidth = jpeg.info.width;
      naturalHeight = jpeg.info.height;
    }

    for (const [format, { data }] of [["avif", avif], ["webp", webp], ["jpeg", jpeg]]) {
      const filename = `${slug}-${width}.${format === "jpeg" ? "jpg" : format}`;
      await writeFile(path.join(outputDir, filename), data);
      formats[format].push({ width, src: `/images/${filename}` });
      outputBytes += data.length;
      if (data.length > MAX_BYTES) oversized.push(`${filename} (${(data.length / 1024).toFixed(0)}KB)`);
    }
  }

  return {
    slug,
    sourceBytes: sourceBuffer.length,
    outputBytes,
    oversized,
    manifestEntry: {
      width: naturalWidth,
      height: naturalHeight,
      blurDataURL: `data:image/jpeg;base64,${blurBuffer.toString("base64")}`,
      formats,
    },
  };
}

async function main() {
  // assets-src/ is gitignored, so it is absent in CI. Processed output in
  // public/images/ and content/images.json is committed, so CI must skip
  // this step rather than fail or rewrite the manifest.
  if (!existsSync(assetsDir)) {
    console.log(`No assets-src/ here — using committed images. Skipping.`);
    return;
  }

  await mkdir(outputDir, { recursive: true });
  await mkdir(path.dirname(manifestPath), { recursive: true });

  const files = await findSourceImages(assetsDir);
  if (files.length === 0) {
    console.log(`No source photos found in ${assetsDir} (logos/ is skipped by design).`);
    if (!existsSync(manifestPath)) await writeFile(manifestPath, "{}\n");
    return;
  }

  const manifest = {};
  let totalBefore = 0;
  let totalAfter = 0;
  const allOversized = [];

  for (const file of files) {
    const result = await processImage(file);
    manifest[result.slug] = result.manifestEntry;
    totalBefore += result.sourceBytes;
    totalAfter += result.outputBytes;
    allOversized.push(...result.oversized);
    console.log(
      `${result.slug}: ${(result.sourceBytes / 1024 / 1024).toFixed(2)}MB -> ${(result.outputBytes / 1024).toFixed(0)}KB (9 files)`,
    );
  }

  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

  console.log(`\nProcessed ${files.length} source photo(s) into ${Object.keys(manifest).length} manifest entries.`);
  console.log(
    `Total size: ${(totalBefore / 1024 / 1024).toFixed(2)}MB -> ${(totalAfter / 1024 / 1024).toFixed(2)}MB`,
  );
  if (allOversized.length > 0) {
    console.warn(`\nWarning: ${allOversized.length} output file(s) exceeded 200KB:`);
    for (const name of allOversized) console.warn(`  ${name}`);
  }
}

main();
