
"use client";

import { useEffect, useState } from "react";

type Photo = {
  image: string;
  caption?: string;
};

export default function EventGallery({
  photos,
}: {
  photos: Photo[];
}) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);

      if (event.key === "ArrowRight") {
        setActive((current) =>
          current === null
            ? null
            : (current + 1) % photos.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActive((current) =>
          current === null
            ? null
            : (current - 1 + photos.length) % photos.length
        );
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, photos.length]);

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {photos.map((photo, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            aria-label={`Enlarge photo ${index + 1}`}
            className="group overflow-hidden text-left"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#073638]">
              <img
                src={photo.image}
                alt={photo.caption || `Event photo ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {photo.caption && (
              <p className="mt-2 text-xs opacity-70">
                {photo.caption}
              </p>
            )}
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Event photo gallery"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-5 text-white"
          onClick={() => setActive(null)}
        >
          <button
            autoFocus
            aria-label="Close gallery"
            onClick={() => setActive(null)}
            className="absolute right-6 top-6 text-4xl"
          >
            ×
          </button>

          <div
            className="flex w-full max-w-6xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={photos[active].image}
              alt={photos[active].caption || "Event photograph"}
              className="max-h-[72vh] max-w-full object-contain"
            />
          </div>

          <p className="mt-5 text-center text-sm text-white/70">
            {photos[active].caption}
          </p>

          <div
            className="mt-5 flex items-center gap-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Previous photo"
              onClick={() =>
                setActive(
                  (active - 1 + photos.length) % photos.length
                )
              }
              className="rounded-full border border-white/40 px-5 py-3"
            >
              ←
            </button>

            <span className="text-sm">
              {active + 1} / {photos.length}
            </span>

            <button
              aria-label="Next photo"
              onClick={() =>
                setActive((active + 1) % photos.length)
              }
              className="rounded-full border border-white/40 px-5 py-3"
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
