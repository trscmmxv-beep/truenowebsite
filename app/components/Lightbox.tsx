import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Picture } from "./Picture";

type LightboxImage = { image: string; alt: string };

const SWIPE_MIN_PX = 50;

// 5.7 Gallery — album lightbox. ←/→/Esc, swipe on touch, focus trapped while
// open and returned to whatever opened it on close. Body scroll is locked
// while open. The next image is preloaded.
export function Lightbox({
  title,
  images,
  index,
  onClose,
  onNavigate,
  returnFocusTo,
}: {
  title: string;
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  returnFocusTo?: HTMLElement | null;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  // Safari and Firefox on macOS do not focus a button on click, so the opener is
  // passed in explicitly; document.activeElement is only the fallback.
  const opener = useRef<HTMLElement | null>(
    returnFocusTo ?? (document.activeElement as HTMLElement | null),
  );

  useEffect(() => {
    closeRef.current?.focus();
    const target = opener.current;
    return () => target?.focus();
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate((index + 1) % images.length);
      if (event.key === "ArrowLeft") onNavigate((index - 1 + images.length) % images.length);

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        const inside = dialogRef.current.contains(active);
        if (event.shiftKey && (active === first || !inside)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !inside)) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [index, images.length, onClose, onNavigate]);

  const current = images[index];
  const next = images[(index + 1) % images.length];

  function onTouchEnd(event: React.TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || images.length < 2) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    onNavigate(dx < 0 ? (index + 1) % images.length : (index - 1 + images.length) % images.length);
  }

  // Portalled to the document body — a fixed-position overlay nested inside a
  // transformed ancestor (Reveal's translate-y on scroll-in) would otherwise be
  // positioned relative to that ancestor instead of the viewport.
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/95 px-4 pb-16"
      onClick={onClose}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={onTouchEnd}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border-2 border-thunder text-2xl text-thunder hover:bg-thunder hover:text-carbon"
      >
        ×
      </button>

      {images.length > 1 && (
        <button
          type="button"
          aria-label="Previous image"
          onClick={(event) => {
            event.stopPropagation();
            onNavigate((index - 1 + images.length) % images.length);
          }}
          className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border-2 border-thunder text-2xl text-thunder hover:bg-thunder hover:text-carbon md:left-4"
        >
          ‹
        </button>
      )}

      <div className="max-w-[90vw]" onClick={(event) => event.stopPropagation()}>
        <Picture
          image={current.image}
          alt={current.alt}
          sizes="90vw"
          loading="eager"
          className="max-h-[75vh] w-auto object-contain"
        />
      </div>

      {images.length > 1 && (
        <div hidden aria-hidden="true">
          <Picture image={next.image} alt="" sizes="90vw" loading="eager" />
        </div>
      )}

      {images.length > 1 && (
        <button
          type="button"
          aria-label="Next image"
          onClick={(event) => {
            event.stopPropagation();
            onNavigate((index + 1) % images.length);
          }}
          className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border-2 border-thunder text-2xl text-thunder hover:bg-thunder hover:text-carbon md:right-4"
        >
          ›
        </button>
      )}

      <div
        aria-live="polite"
        className="absolute inset-x-0 bottom-0 border-t-2 border-red bg-carbon px-4 py-4 text-center font-display text-lg font-bold uppercase tracking-[0.08em] text-white"
        onClick={(event) => event.stopPropagation()}
      >
        {title} —{" "}
        <span className="text-thunder">
          {index + 1} / {images.length}
        </span>
      </div>
    </div>,
    document.body,
  );
}
