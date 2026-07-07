import type { Metadata } from "next";
import { imageBank, siteConfig } from "@/lib/site-data";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function createMetadata({
  title,
  description,
  path = "/",
  image = imageBank.heroPoster
}: SeoInput): Metadata {
  const url = new URL(path, siteConfig.url).toString();

  return {
    title,
    description,
    icons: {
      icon: [
        {
          url: "/favicon.png",
          type: "image/png"
        }
      ],
      shortcut: "/favicon.png",
      apple: [
        {
          url: "/apple-icon.png",
          type: "image/png"
        }
      ]
    },
    alternates: {
      canonical: url
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1600,
          height: 900,
          alt: title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    },
    keywords: [
      "Paddy's Paradise",
      "Sri Lanka eco resort",
      "eco luxury retreat Sri Lanka",
      "agro tourism Sri Lanka",
      "Piliyandala villa retreat",
      "Kahapola resort",
      "bird watching Sri Lanka",
      "wetland retreat Sri Lanka",
      "wellness retreat Sri Lanka",
      "sustainable tourism Sri Lanka",
      "nature resort near Colombo",
      "biodiversity tourism Sri Lanka"
    ]
  };
}

export function resortSchema() {
  const logoUrl = new URL(siteConfig.logo, siteConfig.url).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Resort",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: logoUrl,
    image: imageBank.heroPoster,
    telephone: `${siteConfig.phonePrimary} / ${siteConfig.phoneSecondary}`,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Paddy's Paradise PVT Ltd, 49/2/2 Watamawatha",
      addressLocality: "Piliyandala",
      addressRegion: "Western Province",
      addressCountry: "LK"
    },
    amenityFeature: [
      "Luxury accommodation",
      "Organic farming",
      "Ayurveda wellness",
      "Bird watching",
      "Wetland nature trails",
      "Swimming pool",
      "Rainwater harvesting",
      "Solar energy"
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true
    })),
    touristType: [
      "Eco tourists",
      "Luxury travellers",
      "Wellness travellers",
      "Nature photographers",
      "Bird watchers"
    ]
  };
}
