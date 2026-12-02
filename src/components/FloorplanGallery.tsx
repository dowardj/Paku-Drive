"use client";

import Image from "next/image";
import { useState } from "react";
import type { PropertyImage } from "@/data/images";
import { ImageLightbox } from "@/components/ImageLightbox";

type FloorplanGalleryProps = {
  images: PropertyImage[];
  title?: string;
  description?: string;
};

export function FloorplanGallery({
  images,
  title = "Floorplans",
  description = "Architectural floorplans for 203 Paku Drive. Measurements are indicative and should be independently verified.",
}: FloorplanGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <h2 className="text-2xl text-ink">{title}</h2>
        <p className="max-w-3xl text-sm text-ink/70">{description}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {images.map((image, index) => (
          <figure
            key={image.src}
            className="overflow-hidden rounded-2xl border border-black/10 bg-white p-3 shadow-soft"
          >
            <button
              type="button"
              className="relative aspect-[4/3] w-full cursor-zoom-in bg-[#f7f5f1]"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${image.alt} in lightbox`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </button>
            <figcaption className="px-1 pt-3 text-sm text-ink/75">{image.alt}</figcaption>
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
    </section>
  );
}
