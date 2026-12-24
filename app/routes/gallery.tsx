import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import type { Route } from "./+types/gallery";
import { Reveal } from "../components/Reveal";
import { AlbumGrid } from "../components/AlbumGrid";
import { PageTitle } from "../components/PageTitle";
import { getGallery } from "../lib/content";
import { seo } from "../lib/site";
import type { GalleryAlbum } from "../lib/schemas";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/gallery",
    title: "Skating Photos: Camps and Championships | Trueno Sports",
    description:
      "Photos from Trueno skating camps in Durg, Rajnandgaon and Dhamtari, the M-Power Championship 2025 and the Chhattisgarh state championship 2024.",
  });
}

// `hash` is the deep-link: /gallery#events, /gallery#camps, /gallery#training.
const FILTERS: { label: string; value: "all" | GalleryAlbum["kind"]; hash: string }[] = [
  { label: "All", value: "all", hash: "" },
  { label: "Events", value: "event", hash: "events" },
  { label: "Camps", value: "camp", hash: "camps" },
  { label: "Training", value: "training", hash: "training" },
];

function filterFromHash(hash: string) {
  const name = hash.replace(/^#/, "").toLowerCase();
  return FILTERS.find((f) => f.hash !== "" && f.hash === name)?.value ?? "all";
}

export default function Gallery() {
  const albums = getGallery();
  const { hash } = useLocation();
  const navigate = useNavigate();
  // The hash is not sent to the server, so the first render is always "all"; the
  // effect applies the hash after hydration (and on later hash-only navigations).
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("all");
  useEffect(() => setFilter(filterFromHash(hash)), [hash]);

  const visible = FILTERS.filter((f) => f.value === "all" || albums.some((a) => a.kind === f.value));
  const activeFilter = visible.some((f) => f.value === filter) ? filter : "all";
  const filtered = activeFilter === "all" ? albums : albums.filter((album) => album.kind === activeFilter);

  return (
    <main>
      <section className="bg-carbon px-6 pt-16 pb-12 text-white md:pt-24 md:pb-16">
        <div className="mx-auto max-w-[1200px]">
          <PageTitle label="Skating photos: camps and championships">
            Wheels down. <span className="text-thunder">Cameras up.</span>
          </PageTitle>
          <p className="mt-6 max-w-2xl text-body text-white/80">
            Every album here is a real session or a real event — no stock, no staging. Tap an
            album to open it.
          </p>
        </div>
      </section>

      <Reveal>
        <section className="px-6 py-12 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            {visible.length > 2 && (
              <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter albums">
                {visible.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === f.value}
                    onClick={() => {
                      setFilter(f.value);
                      navigate({ hash: f.hash }, { replace: true, preventScrollReset: true });
                    }}
                    className={`border-2 px-4 py-2 font-display text-lg font-bold uppercase tracking-[0.06em] transition-colors duration-200 ${
                      activeFilter === f.value
                        ? "border-carbon bg-carbon text-thunder"
                        : "border-carbon bg-transparent text-carbon hover:bg-carbon hover:text-thunder"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
            <h2 className="sr-only">Albums</h2>
            <AlbumGrid albums={filtered} columns={3} onFirstScreen />
          </div>
        </section>
      </Reveal>
    </main>
  );
}
