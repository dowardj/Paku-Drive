import { propertyDetails } from "@/config/property";
import { siteConfig } from "@/config/site";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: siteConfig.title,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "203 Paku Drive",
      addressLocality: "Tairua",
      addressRegion: "Waikato",
      addressCountry: "NZ",
    },
    floorSize: {
      "@type": "QuantitativeValue",
      value: 326,
      unitCode: "MTK",
    },
    numberOfRooms: 3,
    image: [new URL(siteConfig.ogImage, siteConfig.url).toString()],
    url: siteConfig.url,
    offers: {
      "@type": "Offer",
      price: "2200000",
      priceCurrency: "NZD",
      availability: "https://schema.org/InStock",
      priceValidUntil: "2027-12-31",
      description: propertyDetails.askingPriceNote,
    },
    potentialAction: {
      "@type": "CommunicateAction",
      target: new URL("/contact", siteConfig.url).toString(),
      name: "Request Information",
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
