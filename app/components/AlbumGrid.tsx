import { useRef, useState } from "react";
import { Picture } from "./Picture";
import { Lightbox } from "./Lightbox";
import type { GalleryAlbum } from "../lib/schemas";

const KIND_LABEL: Record<GalleryAlbum["kind"], string> = {
  training: "Training",
  event: "Event",
  camp: "Camp",
};

// One album in the Lightbox. Mount it only while an album is open (key it by
// slug) so the photo index starts at the first image every time.
export function AlbumLightbox({
  album,
  onClose,
  returnFocusTo,
}: {
  album: GalleryAlbum;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}) {
  const [index, setIndex] = useState(0);
  const images = album.images.map((image, i) => ({
    image,
    alt: `${album.title}, ${album.city} — photo ${i + 1} of ${album.images.length}`,
  }));

  return (
    <Lightbox
      title={album.title}
      images={images}
      index={index}
      onClose={onClose}
      onNavigate={setIndex}
      returnFocusTo={returnFocusTo}
    />
  );
}

// Photo-first album grid: the cover is the card, the caption sits on top of it.
// Shared by /gallery and the event sections of /events.
export function AlbumGrid({
  albums,
  columns = 3,
  onFirstScreen = false,
}: {
  albums: GalleryAlbum[];
  columns?: 2 | 3 | 4;
  /** true where the grid is the first thing on the page: its first row then loads at once. */
  onFirstScreen?: boolean;
}) {
  const [openAlbum, setOpenAlbum] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const activeAlbum = openAlbum !== null ? albums[openAlbum] : null;

  const gridCols =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <div className={`grid gap-4 ${gridCols}`}>
        {albums.map((album, albumIndex) => (
          <button
            key={album.slug}
            type="button"
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setOpenAlbum(albumIndex);
            }}
            aria-label={`Open album: ${album.title}`}
            className="group relative aspect-[4/3] overflow-hidden border-2 border-transparent bg-carbon text-left outline-none transition-colors duration-200 focus-visible:border-red"
          >
            <Picture
              image={album.cover}
              alt={`${album.title}, ${album.city}`}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              loading={onFirstScreen && albumIndex < columns ? "eager" : "lazy"}
              fetchPriority={onFirstScreen && albumIndex === 0 ? "high" : "auto"}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="inline-block -skew-x-[12deg] bg-red px-2 py-0.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-white">
                <span className="inline-block skew-x-[12deg]">
                  {KIND_LABEL[album.kind]}
                  {album.date ? ` · ${album.date}` : ""}
                </span>
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold leading-none text-white">{album.title}</h3>
              <p className="mt-1 text-sm text-white/75">
                {album.city} · {album.images.length} photos
              </p>
            </div>
          </button>
        ))}
      </div>

      {activeAlbum && (
        <AlbumLightbox
          key={activeAlbum.slug}
          album={activeAlbum}
          onClose={() => setOpenAlbum(null)}
          returnFocusTo={trigger.current}
        />
      )}
    </>
  );
}
