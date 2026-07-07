import type { Metadata } from "next";
import Image from "next/image";
import { BeforeAfterSlider } from "@/components/features/before-after-slider";
import { ConstructionCounter } from "@/components/features/construction-counter";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { StorySplit } from "@/components/sections/story-split";
import {
  constructionTimeline,
  imageBank,
  originalAboutHighlights,
  originalWebsiteCopy,
  seoPages,
  whyPaddysParadise
} from "@/lib/site-data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  ...seoPages.about,
  path: "/about",
  image: imageBank.nature
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="From abandoned paddy field to living eco-paradise."
        intro={originalWebsiteCopy.about.title}
        image={imageBank.nature}
      />

      <StorySplit
        eyebrow="Land story"
        title="A landscape that had already begun healing itself."
        intro={`${originalWebsiteCopy.welcome.description} ${originalWebsiteCopy.welcome.land}`}
        image={imageBank.before}
        alt="Restored land and tropical vegetation"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {[
            "Residual water channels and paddy bunds guide the retreat's water-sensitive thinking.",
            "Seasonal water retention supports pond, wetland, and biodiversity programming.",
            "Natural regeneration informs a soft development language rather than a hard resort footprint.",
            "The guest journey is rooted in the land's transformation, not just the villa."
          ].map((item) => (
            <div key={item} className="border-l border-gold-600 bg-sand-100/70 p-4 text-sm leading-7 text-earth-700">
              {item}
            </div>
          ))}
        </div>
      </StorySplit>

      <section className="bg-forest-950 py-20 text-sand-50">
        <div className="container-luxury grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Mission",
              text: originalWebsiteCopy.about.mission
            },
            {
              title: "Vision",
              text: originalWebsiteCopy.about.vision
            }
          ].map((item) => (
            <Reveal key={item.title}>
              <article className="border border-sand-50/14 bg-sand-50/8 p-8">
                <h2 className="font-serif text-5xl text-gold-300">{item.title}</h2>
                <p className="mt-6 text-base leading-8 text-sand-100/76">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Original story markers"
            title="The details that defined the first Paddy's Paradise website."
            intro="These foundation points explain the land, villa, greenhouse, wellness, and organic farming ecosystem behind the retreat."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {originalAboutHighlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="min-h-full border border-forest-900/10 bg-sand-50 p-6 shadow-soft">
                  <p className="font-serif text-4xl text-gold-700">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-5 font-serif text-3xl leading-tight text-forest-950">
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

      <StorySplit
        eyebrow="Why Paddy's Paradise"
        title="Luxury that feels quieter, slower, and more connected."
        intro="The retreat is positioned for guests who want refined comfort without losing the feeling of being in a living landscape. Water, shade, food, wildlife, and care are treated as design materials."
        image={imageBank.pond}
        alt="Natural pond at Paddy's Paradise"
        reverse
      >
        <div className="grid gap-3">
          {whyPaddysParadise.map((item) => (
            <div key={item} className="border border-forest-900/10 bg-sand-50 p-4 text-sm font-semibold leading-7 text-forest-950 shadow-soft">
              {item}
            </div>
          ))}
        </div>
      </StorySplit>

      <section id="development-journey" className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Development journey"
            title="A story-led property with a clear future."
            intro="The founder story, location story, construction progress, and future hospitality vision can become a strong editorial spine for the brand."
            align="center"
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              ["Founder Story", "A stewardship narrative centered on land repair, Sri Lankan hospitality, and a new eco-agri model."],
              ["Location Story", "Close to Colombo, yet immersed in the quieter green character of Kahapola and Piliyandala."],
              ["Future Vision", "A complete retreat with accommodation, wellness, biodiversity education, agro tourism, and private experiences."]
            ].map(([title, text]) => (
              <Reveal key={title}>
                <article className="border border-forest-900/12 bg-sand-50 p-7 shadow-soft">
                  <h3 className="font-serif text-3xl text-forest-950">{title}</h3>
                  <p className="mt-4 text-sm leading-7 text-earth-700">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20">
        <div className="container-luxury">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <Reveal>
              <ConstructionCounter />
            </Reveal>
            <Reveal delay={0.08}>
              <SectionHeading
                eyebrow="Property development"
                title="A careful transformation, now part of the About story."
                intro="Because Paddy's Paradise is still under construction, the progress story belongs here: within the land, founder, sustainability, and future hospitality narrative rather than as a separate project page."
              />
              <div className="mt-8">
                <BeforeAfterSlider />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {constructionTimeline.map((item, index) => (
              <Reveal key={item.phase} delay={index * 0.04}>
                <article className="min-h-full overflow-hidden border border-forest-900/12 bg-sand-50 shadow-soft">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.image}
                      alt={item.phase}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-serif text-3xl text-gold-700">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-earth-700">
                      {item.date}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-tight text-forest-950">
                      {item.phase}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-earth-700">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Step into a landscape designed to be remembered." />
    </>
  );
}
