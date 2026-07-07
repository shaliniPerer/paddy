import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { ExperienceCard } from "@/components/sections/experience-card";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { WeatherWidget } from "@/components/features/weather-widget";
import {
  experienceList,
  imageBank,
  originalExperienceGroups,
  originalServiceBlocks,
  originalSignatureExperiences,
  originalWebsiteCopy,
  seoPages
} from "@/lib/site-data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  ...seoPages.experiences,
  path: "/experiences",
  image: imageBank.greenhouse
});

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title={originalWebsiteCopy.experiences.title}
        intro={originalWebsiteCopy.experiences.description}
        image={imageBank.greenhouse}
        cta={{ label: "Plan Experiences", href: "/contact" }}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Signature experiences"
            title="Curated moments for guests who want depth, not noise."
            intro="Each experience can be packaged as a day visit, villa-stay inclusion, private retreat add-on, or photographer-friendly itinerary."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {experienceList.map((experience, index) => (
              <Reveal key={experience.title} delay={index * 0.04}>
                <ExperienceCard {...experience} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-950 py-20 text-sand-50">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Experience details"
            title="Relax, inspire, reconnect with nature."
            intro="The previous site grouped the guest experience into villa comfort, Ayurveda, agri-tourism, nature exploration, and sustainable eco systems."
            className="text-sand-50 [&_h2]:text-sand-50 [&_p:not(.eyebrow)]:text-sand-100/74"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {originalExperienceGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.04}>
                <article className="min-h-full border border-sand-50/14 bg-sand-50/8 p-6">
                  <p className="font-serif text-4xl text-gold-300">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-5 font-serif text-3xl leading-tight text-sand-50">
                    {group.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-sand-100/74">
                    {group.description}
                  </p>
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-sand-100/82">
                    {group.items.map((item) => (
                      <li key={item} className="border-l border-gold-300 pl-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Services"
            title="Detailed retreat services from the original website."
            intro="This section keeps the practical service descriptions and program notes intact while presenting them inside the new luxury experience system."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {originalServiceBlocks.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04}>
                <article className="min-h-full border border-forest-900/10 bg-sand-50 p-7 shadow-soft">
                  <h2 className="font-serif text-4xl leading-tight text-forest-950">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-earth-700">
                    {service.description}
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <p key={item} className="border-l border-gold-600 pl-3 text-sm font-semibold leading-6 text-forest-900">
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

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="What you can experience"
            title="Greenhouses, Ayurveda, and nature-rich farm discovery."
            intro="The original Home page introduced these as signature moments inside the Paddy's Paradise experience."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {originalSignatureExperiences.map((experience, index) => (
              <Reveal key={experience.title} delay={index * 0.05}>
                <article className="group overflow-hidden bg-sand-50 shadow-soft">
                  <div className="image-sheen relative aspect-[4/3]">
                    <Image
                      src={experience.image}
                      alt={experience.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="font-serif text-3xl leading-tight text-forest-950">
                      {experience.title}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-earth-700">
                      {experience.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20">
        <div className="container-luxury grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <Reveal>
            <WeatherWidget />
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow="Sunrise and weather"
              title="Plan around light, birdsong, and the cooler hours."
              intro="The weather widget gives guests an immediate sense of temperature, wind, humidity, and sunrise/sunset timing for Kahapola."
            />
            <Button asChild variant="outline" className="mt-8">
              <Link href="/contact">
                Ask For An Itinerary <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Experience flow"
            title="A sample day that moves with the landscape."
            align="center"
          />
          <div className="mt-12 grid gap-px bg-forest-900/12 md:grid-cols-4">
            {[
              ["06:00", "Sunrise pond walk and bird watching"],
              ["09:30", "Greenhouse tour and herbal garden session"],
              ["14:00", "Poolside rest, heat therapy, or Ayurveda treatment"],
              ["17:30", "Photography trail and garden dinner story"]
            ].map(([time, text]) => (
              <Reveal key={time}>
                <article className="bg-sand-50 p-7">
                  <p className="font-serif text-4xl text-gold-700">{time}</p>
                  <p className="mt-4 text-sm leading-7 text-earth-700">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Shape a stay around what you came to feel." />
    </>
  );
}
