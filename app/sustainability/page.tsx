import type { Metadata } from "next";
import { CtaBand } from "@/components/site/cta-band";
import { IconByName } from "@/components/site/icon-map";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { StorySplit } from "@/components/sections/story-split";
import {
  imageBank,
  originalExperienceGroups,
  originalServiceBlocks,
  seoPages,
  sustainabilityItems
} from "@/lib/site-data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  ...seoPages.sustainability,
  path: "/sustainability",
  image: imageBank.greenhouse
});

export default function SustainabilityPage() {
  const ecoLiving = originalServiceBlocks.find(
    (item) => item.title === "Sustainability & Eco Living"
  );
  const ecoSystems = originalExperienceGroups.find(
    (item) => item.title === "Sustainability & Eco Systems"
  );

  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title="Eco tourism made visible, beautiful, and practical."
        intro="Rainwater harvesting, native plant conservation, organic farming, waste management, water conservation, environmental protection, and community development become part of the retreat experience."
        image={imageBank.greenhouse}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Eco commitments"
            title="A lighter way to host, farm, restore, and educate."
            intro="The sustainability page is designed to build trust with luxury travellers who want comfort without environmental indifference."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {sustainabilityItems.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="min-h-full border border-forest-900/10 bg-sand-50 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-luxury">
                  <div className="grid size-12 place-items-center bg-gold-300/25 text-gold-700">
                    <IconByName name={item.icon} className="size-5" />
                  </div>
                  <h2 className="mt-6 font-serif text-3xl leading-tight text-forest-950">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-earth-700">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-950 py-20 text-sand-50">
        <div className="container-luxury grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="Sustainability systems"
            title="Environmentally responsible design and operations."
            intro="The original website made the practical eco systems visible: solar energy, water conservation, pond care, organic waste management, efficient architecture, and reduced plastic use."
            className="text-sand-50 [&_h2]:text-sand-50 [&_p:not(.eyebrow)]:text-sand-100/74"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {[ecoLiving, ecoSystems].filter(Boolean).map((group) => (
              <Reveal key={group?.title}>
                <article className="min-h-full border border-sand-50/14 bg-sand-50/8 p-7">
                  <h2 className="font-serif text-4xl leading-tight text-gold-300">
                    {group?.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-sand-100/74">
                    {group?.description}
                  </p>
                  <div className="mt-6 grid gap-3">
                    {group?.items.map((item) => (
                      <p key={item} className="border-l border-gold-300 pl-3 text-sm font-semibold leading-6 text-sand-50">
                        {item}
                      </p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StorySplit
        eyebrow="Organic farming"
        title="From greenhouse learning to farm-to-table hospitality."
        intro="Sustainable farming is positioned as both an operational practice and a premium guest experience: planting, harvesting, composting, culinary learning, and herbal interpretation."
        image={imageBank.greenhouse}
        alt="Organic greenhouse at Paddy's Paradise"
      />

      <StorySplit
        eyebrow="Water and energy"
        title="Rain, sun, ponds, and shade as part of the resort system."
        intro="Solar energy, water conservation, rainwater harvesting, pond management, efficient lighting, and low-impact guest education help turn sustainability into a lived experience."
        image={imageBank.pond}
        alt="Water conservation pond at Paddy's Paradise"
        reverse
      />

      <CtaBand title="Travel beautifully, and tread lighter while you do." />
    </>
  );
}
