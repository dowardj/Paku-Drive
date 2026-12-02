import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { FloorplanGallery } from "@/components/FloorplanGallery";
import {
  ArchitecturalRendersPlaceholder,
  DroneVideoPlaceholder,
  Walkthrough3DPlaceholder,
} from "@/components/placeholders";
import {
  cleanFloorplanImages,
  dimensionedFloorplanImages,
  exteriorImages,
  interiorImages,
  locationImages,
} from "@/data/images";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View the image gallery for 203 Paku Drive, Tairua, including panoramic outlooks, interiors, and floorplans.",
};

export default function GalleryPage() {
  return (
    <div className="px-6 py-12">
      <section className="mx-auto w-full max-w-content space-y-12">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-bronze">Visual Portfolio</p>
          <h1 className="text-4xl text-ink">Property Gallery</h1>
          <p className="max-w-3xl text-ink/75">
            Exterior, aerial location, interiors, and floorplans for 203 Paku Drive on Paku Hill, Tairua.
          </p>
        </div>

        {exteriorImages.length > 0 ? (
          <section className="space-y-4">
            <h2 className="text-2xl text-ink">Exterior & Aerial</h2>
            <GalleryGrid images={exteriorImages} />
          </section>
        ) : null}

        {locationImages.length > 0 ? (
          <section className="space-y-4">
            <h2 className="text-2xl text-ink">Location on Paku Hill</h2>
            <p className="max-w-3xl text-sm text-ink/70">
              Marked aerials showing the property position relative to coastline and surrounding hillside homes.
            </p>
            <GalleryGrid images={locationImages} />
          </section>
        ) : null}

        {interiorImages.length > 0 ? (
          <section className="space-y-4">
            <h2 className="text-2xl text-ink">Interiors</h2>
            <GalleryGrid images={interiorImages} />
          </section>
        ) : null}

        <FloorplanGallery images={cleanFloorplanImages} title="Floorplans" />

        {dimensionedFloorplanImages.length > 0 ? (
          <FloorplanGallery
            images={dimensionedFloorplanImages}
            title="Floorplans with Dimensions"
            description="Dimensioned plans for planning and due diligence. Measurements are indicative and not guaranteed."
          />
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          <DroneVideoPlaceholder />
          <Walkthrough3DPlaceholder />
          <ArchitecturalRendersPlaceholder />
        </div>
      </section>
    </div>
  );
}
