import generatedImages from "./images.generated.json";

export type ImageCategory = "exterior" | "interior" | "view" | "floorplan" | "location" | "mixed";

export type PropertyImage = {
  src: string;
  alt: string;
  category: ImageCategory;
};

type GeneratedImage = {
  src: string;
  alt: string;
  category?: ImageCategory;
  sourcePath?: string;
  responsiveWebp: string[];
};

const generated = generatedImages as GeneratedImage[];

const inferCategory = (image: GeneratedImage): ImageCategory => {
  if (image.category) return image.category;
  const token = `${image.alt} ${image.src} ${image.sourcePath ?? ""}`.toLowerCase();
  if (token.includes("drone markings") || token.includes("location-")) return "location";
  if (token.includes("floor") || token.includes("schematic") || token.includes("plan")) return "floorplan";
  if (token.includes("dji_")) return "exterior";
  if (token.includes("_dsc") || token.includes("dsc")) return "interior";
  return "exterior";
};

export const propertyImages: PropertyImage[] = generated.map((image) => ({
  src: image.src,
  alt: image.alt,
  category: inferCategory(image),
}));

export const exteriorImages = propertyImages.filter(
  (image) => image.category === "exterior" || image.category === "view",
);

export const interiorImages = propertyImages.filter((image) => image.category === "interior");

export const locationImages = propertyImages.filter((image) => image.category === "location");

export const floorplanImages = propertyImages.filter((image) => image.category === "floorplan");

/** Clean floorplans preferred for display; fall back to all floorplans. */
export const cleanFloorplanImages = (() => {
  const withoutDim = floorplanImages.filter((image) => image.src.includes("without-dim"));
  return withoutDim.length > 0 ? withoutDim : floorplanImages;
})();

export const dimensionedFloorplanImages = floorplanImages.filter((image) =>
  image.src.includes("with-dim"),
);

/** Hero prefers unmarked exteriors, then location, then interiors as last resort. */
export const heroImages = (() => {
  const preferred = exteriorImages.filter((image) => !image.src.includes("location-"));
  if (preferred.length >= 4) return preferred;
  return [...preferred, ...locationImages, ...interiorImages].slice(0, 12);
})();
