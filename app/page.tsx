import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccommodationCard } from "@/components/sections/accommodation-card";
import { BeforeAfterSlider } from "@/components/features/before-after-slider";
import { ConstructionCounter } from "@/components/features/construction-counter";
import { CtaBand } from "@/components/site/cta-band";
import { ExperienceCard } from "@/components/sections/experience-card";
import { HeroCinematic } from "@/components/sections/hero-cinematic";
import { IconByName } from "@/components/site/icon-map";
import { ParallaxImage } from "@/components/sections/parallax-image";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import {
  accommodations,
  biodiversityGroups,
  featuredExperiences,
  galleryImages,
  imageBank,
  originalFeaturedRetreats,
  originalServiceBlocks,
  originalWebsiteCopy,
  seoPages,
  testimonials
} from "@/lib/site-data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ ...seoPages.home, path: "/" });

export default function HomePage() {
  return (
    <>
      <HeroCinematic />

      <section id="welcome" className="section-padding">
        <div className="container-luxury grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <ParallaxImage
              src={imageBank.pond}
              alt="Pond and tropical landscape at Paddy's Paradise"
              className="min-h-[560px] shadow-luxury"
              priority
            />
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow="Welcome story"
              title={originalWebsiteCopy.welcome.title}
              intro={`${originalWebsiteCopy.welcome.kicker} ${originalWebsiteCopy.welcome.description}`}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["Luxury", "5-bedroom villa living with intimate service."],
                ["Nature", "Ponds, palms, wetlands, birds, and shaded paths."],
                ["Purpose", "Regenerative agriculture and lighter operations."]
              ].map(([title, text]) => (
                <div key={title} className="border-l border-gold-600 bg-sand-100/70 p-5">
                  <h3 className="font-serif text-2xl text-forest-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-earth-700">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 border border-forest-900/12 bg-sand-50 p-6 shadow-soft">
              <p className="eyebrow text-gold-700">{originalWebsiteCopy.homeHero.title}</p>
              <p className="mt-4 font-serif text-2xl leading-snug text-forest-950">
                {originalWebsiteCopy.homeHero.vision}
              </p>
              <p className="mt-4 text-sm leading-7 text-earth-700">
                {originalWebsiteCopy.homeHero.summary}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest-950 py-20 text-sand-50">
        <div className="container-luxury">
          <Reveal>
            <SectionHeading
              eyebrow="Featured experiences"
              title="Designed for slow discovery, not hurried sightseeing."
              intro="Move between birdsong, garden learning, wellness rituals, poolside rest, and photographic light with a pace that feels personal."
              className="text-sand-50 [&_h2]:text-sand-50 [&_p:not(.eyebrow)]:text-sand-100/74"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredExperiences.map((experience, index) => (
              <Reveal key={experience.title} delay={index * 0.05}>
                <ExperienceCard {...experience} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 border-t border-sand-50/14 pt-10">
            <SectionHeading
              eyebrow="Featured retreat concepts"
              title="Original experience ideas, refined for the new site."
              intro="The previous website highlighted Ayurveda wellness, farm-to-table retreats, and agri discovery visits as core reasons to visit."
              className="text-sand-50 [&_h2]:text-sand-50 [&_p:not(.eyebrow)]:text-sand-100/74"
            />
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {originalFeaturedRetreats.map((retreat, index) => (
                <Reveal key={retreat.title} delay={index * 0.05}>
                  <article className="group overflow-hidden border border-sand-50/14 bg-sand-50/8">
                    <div className="image-sheen relative aspect-[4/3]">
                      <Image
                        src={retreat.image}
                        alt={retreat.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,36,27,0),rgba(13,36,27,0.68))]" />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
                        {retreat.label}
                      </p>
                      <h3 className="mt-3 font-serif text-3xl leading-tight text-sand-50">
                        {retreat.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-sand-100/74">
                        {retreat.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <Reveal>
            <SectionHeading
              eyebrow="Our services"
              title="Comprehensive eco-tourism and wellness experiences."
              intro="The original site described Paddy's Paradise as a complete eco-retreat where accommodation, Ayurveda, agriculture, nature, sustainability, private events, and outdoor living work together."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {originalServiceBlocks.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04}>
                <article className="min-h-full border border-forest-900/10 bg-sand-50 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-luxury">
                  <IconByName name={service.icon} className="size-6 text-gold-700" />
                  <h3 className="mt-5 font-serif text-3xl leading-tight text-forest-950">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-earth-700">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Accommodation highlights"
                title="Private villa comfort with the atmosphere of a tropical estate."
                intro="Rooms, suites, and full-villa stays are arranged around shade, water, privacy, and easy movement into nature."
              />
            </Reveal>
            <Button asChild variant="outline">
              <Link href="/accommodation">
                View Accommodation <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-8">
            {accommodations.slice(0, 2).map((accommodation) => (
              <Reveal key={accommodation.title}>
                <AccommodationCard {...accommodation} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20">
        <div className="container-luxury grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Nature and biodiversity"
              title="A wetland retreat shaped around living systems."
              intro="Birds, butterflies, dragonflies, native trees, medicinal plants, pond life, and mangrove-inspired interpretation turn the property into a layered nature experience."
            />
            <Button asChild className="mt-8" variant="primary">
              <Link href="/nature-biodiversity">
                Explore Biodiversity <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {biodiversityGroups.slice(0, 4).map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="border border-forest-900/10 bg-sand-50 p-5 shadow-soft">
                  <IconByName name={item.icon} className="size-6 text-gold-700" />
                  <h3 className="mt-5 font-serif text-2xl text-forest-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-earth-700">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <ConstructionCounter />
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow="Development journey"
              title="From long-resting paddy field to future eco-luxury landmark."
              intro="The transformation story is part of the brand: land restoration, sensitive development, progress documentation, and a clear future hospitality vision."
            />
            <Button asChild variant="outline" className="mt-8">
              <Link href="/about#development-journey">
                View Story <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </Reveal>
          <div className="lg:col-span-2">
            <Reveal>
              <BeforeAfterSlider />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-forest-900 py-20 text-sand-50">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Guest sentiment"
            title="A retreat with a story guests can feel."
            align="center"
            className="text-sand-50 [&_h2]:text-sand-50 [&_p:not(.eyebrow)]:text-sand-100/74"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <Reveal key={testimonial.name}>
                <figure className="border border-sand-50/14 bg-sand-50/8 p-8">
                  <Quote aria-hidden="true" className="size-8 text-gold-300" />
                  <blockquote className="mt-6 font-serif text-3xl leading-snug">
                    &quot;{testimonial.quote}&quot;
                  </blockquote>
                  <figcaption className="mt-7 text-sm text-sand-100/70">
                    <span className="font-bold text-sand-50">{testimonial.name}</span>
                    <span className="block">{testimonial.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Gallery preview"
              title="Architecture, water, gardens, birds, and progress in one visual story."
              intro="A cinematic gallery system supports categories, masonry browsing, and lightbox viewing."
            />
            <Button asChild variant="outline">
              <Link href="/gallery">Open Gallery</Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {galleryImages.slice(0, 4).map((image, index) => (
              <Reveal key={image.src} delay={index * 0.05}>
                <div className="group image-sheen relative aspect-[4/5] overflow-hidden shadow-soft">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
