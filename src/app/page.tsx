import { HeroCarousel } from "@/components/HeroCarousel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { propertyDetails } from "@/config/property";
import { heroImages } from "@/data/images";

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-ink to-[#10151d] px-6 pb-16 pt-8 text-sand">
      <section className="mx-auto grid w-full max-w-content gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.22em] text-mist">International Coastal Offering</p>
          <h1 className="text-4xl leading-tight md:text-5xl">
            203 Paku Drive, Tairua - A Landmark Coastal Property
          </h1>
          <p className="max-w-xl text-base text-sand/80 md:text-lg">
            {propertyDetails.tagline}
          </p>
          <p className="text-2xl font-semibold text-sand md:text-3xl">{propertyDetails.askingPrice}</p>
          <p className="text-sm text-sand/60">{propertyDetails.askingPriceNote}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact?intent=request-information">Request Information</ButtonLink>
            <ButtonLink href="/contact?intent=register-interest" variant="secondary">
              Register Interest
            </ButtonLink>
          </div>
          <div className="grid gap-4 pt-3 md:grid-cols-3">
            <div className="rounded-xl border border-white/15 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-mist">Floor Area</p>
              <p className="mt-2 text-sm text-sand/85">{propertyDetails.floorArea} across multi-level living.</p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-mist">Land Size</p>
              <p className="mt-2 text-sm text-sand/85">{propertyDetails.landSize} freehold hillside site.</p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-mist">Accommodation</p>
              <p className="mt-2 text-sm text-sand/85">
                {propertyDetails.bedrooms} bed · {propertyDetails.bathrooms} bath · {propertyDetails.livingAreas} living
              </p>
            </div>
          </div>
        </div>
        <HeroCarousel images={heroImages} />
      </section>
    </div>
  );
}
