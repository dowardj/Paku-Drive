"use client";

import Image from "next/image";
import { useState } from "react";
import type { PropertyImage } from "@/data/images";
import { ImageLightbox } from "@/components/ImageLightbox";

type GalleryGridProps = {
  images: PropertyImage[];
};

export function GalleryGrid({ images }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <figure
            key={image.src}
            className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-soft"
          >
            <button
              type="button"
              className="relative block aspect-[4/3] w-full cursor-zoom-in text-left"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${image.alt} in lightbox`}
            >
              <Image
                src={encodeURI(image.src)}
                alt={image.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
            </button>
            <figcaption className="px-4 py-3 text-sm text-ink/75">{image.alt}</figcaption>
          </figure>
        ))}
      </div>

      <ImageLightbox
        images={images}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChange={setActiveIndex}
        fit="contain"
      />
    </>
  );
}
