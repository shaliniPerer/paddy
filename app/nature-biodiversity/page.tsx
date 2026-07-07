import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/site/cta-band";
import { IconByName } from "@/components/site/icon-map";
import { NatureMap } from "@/components/features/nature-map";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { biodiversityGroups, imageBank, seoPages } from "@/lib/site-data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  ...seoPages.nature,
  path: "/nature-biodiversity",
  image: imageBank.wetlands
});

export default function NatureBiodiversityPage() {
  return (
    <>
      <PageHero
        eyebrow="Nature and biodiversity"
        title="A highly visual wetland and garden biodiversity experience."
        intro="Explore birds, butterflies, dragonflies, native trees, medicinal plants, wetland ecosystems, mangrove intelligence, reptiles, amphibians, and conservation efforts."
        image={imageBank.wetlands}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Interactive biodiversity showcase"
            title="Touch the map. Follow the habitat layers."
            intro="The estate can be interpreted as a living nature map, with each habitat supporting a different guest experience and conservation story."
          />
          <div className="mt-12">
            <NatureMap />
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Species gallery"
            title="Biodiversity categories built for education and visual storytelling."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {biodiversityGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.04}>
                <article className="group overflow-hidden bg-sand-50 shadow-soft">
                  <div className="image-sheen relative aspect-[4/5]">
                    <Image
                      src={group.image}
                      alt={group.title}
                      fill
                      sizes="(min-width: 1024px) 25vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <IconByName name={group.icon} className="size-5 text-gold-700" />
                    <h3 className="mt-4 font-serif text-3xl text-forest-950">
                      {group.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-earth-700">
                      {group.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Conservation efforts"
            title="A guest-facing ecology story with real operational value."
            intro="The nature page is designed to evolve into a living archive: species sightings, seasonal notes, citizen-science walks, school visits, photographer logs, and conservation updates."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Habitat-sensitive pond and water-edge design",
              "Native and medicinal planting strategy",
              "Chemical-conscious organic agriculture",
              "Quiet bird observation points",
              "Biodiversity documentation and guided interpretation",
              "Community education around wetland value"
            ].map((item) => (
              <Reveal key={item}>
                <div className="border border-forest-900/10 bg-sand-50 p-5 text-sm font-semibold leading-7 text-forest-950 shadow-soft">
                  {item}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Come for luxury. Leave with a deeper sense of nature." />
    </>
  );
}
