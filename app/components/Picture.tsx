import manifest from "../../content/images.json";
import placeholders from "../../content/placeholders.json";

type ImageVariant = { width: number; src: string };

type ImageManifestEntry = {
  width: number;
  height: number;
  blurDataURL: string;
  formats: {
    avif: ImageVariant[];
    webp: ImageVariant[];
    jpeg: ImageVariant[];
  };
};

// Processed photos (local, from scripts/process-images.mjs) win over remote placeholders
// with the same key — so dropping a real photo into assets-src/ replaces the stand-in.
const images: Record<string, ImageManifestEntry> = {
  ...(placeholders as Record<string, ImageManifestEntry>),
  ...(manifest as Record<string, ImageManifestEntry>),
};

function srcSet(variants: ImageVariant[]) {
  return variants.map((variant) => `${variant.src} ${variant.width}w`).join(", ");
}

type Props = {
  image: string;
  alt: string;
  sizes?: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
};

export function Picture({
  image,
  alt,
  sizes = "100vw",
  className = "",
  loading = "lazy",
  fetchPriority = "auto",
}: Props) {
  const entry = images[image];

  if (!entry) {
    throw new Error(
      `Picture: no entry for "${image}" in content/images.json or content/placeholders.json`,
    );
  }

  const { formats, blurDataURL, width, height } = entry;
  const fallback = formats.jpeg[0];

  return (
    <picture>
      {formats.avif.length > 0 && (
        <source type="image/avif" srcSet={srcSet(formats.avif)} sizes={sizes} />
      )}
      {formats.webp.length > 0 && (
        <source type="image/webp" srcSet={srcSet(formats.webp)} sizes={sizes} />
      )}
      <img
        src={fallback.src}
        srcSet={srcSet(formats.jpeg)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={className}
        style={{
          backgroundImage: `url(${blurDataURL})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
    </picture>
  );
}
