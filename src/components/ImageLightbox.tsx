"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { PropertyImage } from "@/data/images";

type ImageLightboxProps = {
  images: PropertyImage[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
  fit?: "cover" | "contain";
};

export function ImageLightbox({
  images,
  index,
  onClose,
  onChange,
  fit = "contain",
}: ImageLightboxProps) {
  const isOpen = index !== null && images[index];

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (index === null) return;
      if (event.key === "ArrowRight") {
        onChange((index + 1) % images.length);
      }
      if (event.key === "ArrowLeft") {
        onChange((index - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [images.length, index, isOpen, onChange, onClose]);

  if (!isOpen || index === null) return null;

  const image = images[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/40 px-3 py-2 text-sm text-white hover:bg-black/60"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        Close
      </button>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/30 bg-black/40 px-3 py-3 text-white hover:bg-black/60 md:left-6"
            onClick={(event) => {
              event.stopPropagation();
              onChange((index - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            type="button"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/30 bg-black/40 px-3 py-3 text-white hover:bg-black/60 md:right-6"
            onClick={(event) => {
              event.stopPropagation();
              onChange((index + 1) % images.length);
            }}
            aria-label="Next image"
          >
            ›
          </button>
        </>
      ) : null}

      <div
        className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-[78vh] w-full">
          <Image
            src={encodeURI(image.src)}
            alt={image.alt}
            fill
            className={fit === "contain" ? "object-contain" : "object-cover"}
            sizes="100vw"
            priority
          />
        </div>
        <div className="mt-4 flex w-full items-center justify-between gap-4 text-sm text-white/80">
          <p>{image.alt}</p>
          <p>
            {index + 1} / {images.length}
          </p>
        </div>
      </div>
    </div>
  );
}
