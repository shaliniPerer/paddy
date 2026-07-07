import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { AccommodationCard } from "@/components/sections/accommodation-card";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import {
  accommodations,
  amenities,
  galleryImages,
  imageBank,
  originalAccommodationDetails,
  originalFacilityDetails,
  originalWebsiteCopy,
  seoPages
} from "@/lib/site-data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  ...seoPages.accommodation,
  path: "/accommodation",
  image: imageBank.villa
});

export default function AccommodationPage() {
  return (
    <>
      <PageHero
        eyebrow="Accommodation"
        title="Luxury rooms, suites, and private villa living."
        intro={originalWebsiteCopy.accommodation.description}
        image={imageBank.villa}
        cta={{ label: "Register Interest", href: "/contact" }}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Stay styles"
            title={originalWebsiteCopy.accommodation.title}
            intro="From individual rooms to a full-villa buyout, each stay is positioned around privacy, calm, and direct connection to the estate."
          />
          <div className="mt-12 grid gap-8">
            {accommodations.map((accommodation) => (
              <Reveal key={accommodation.title}>
                <AccommodationCard {...accommodation} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20">
        <div className="container-luxury grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Amenities"
            title="Comfort, wellness, and nature access in one private estate."
            intro="The villa experience is supported by tactile spaces and ecological infrastructure, creating a premium stay with visible purpose."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {amenities.map((amenity) => (
              <Reveal key={amenity}>
                <div className="flex min-h-16 items-center gap-3 border border-forest-900/10 bg-sand-50 px-4 py-3 text-sm font-semibold text-forest-950">
                  <span className="grid size-7 place-items-center bg-gold-300/28 text-gold-700">
                    <Check aria-hidden="true" className="size-4" />
                  </span>
                  {amenity}
                </div>
              </Reveal>
            ))}
          </div>
          <div className="lg:col-span-2">
            <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1fr_1.2fr]">
              <Reveal>
                <article className="min-h-full border border-forest-900/10 bg-sand-50 p-6 shadow-soft">
                  <h3 className="font-serif text-3xl text-forest-950">Key Features</h3>
                  <div className="mt-5 grid gap-3">
                    {originalAccommodationDetails.keyFeatures.map((feature) => (
                      <p key={feature} className="flex gap-3 text-sm font-semibold text-forest-900">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-700" />
                        {feature}
                      </p>
                    ))}
                  </div>
                </article>
              </Reveal>
              <Reveal delay={0.05}>
                <article className="min-h-full border border-forest-900/10 bg-sand-50 p-6 shadow-soft">
                  <h3 className="font-serif text-3xl text-forest-950">Spaces Breakdown</h3>
                  <div className="mt-5 grid gap-3">
                    {originalAccommodationDetails.spaces.map((space) => (
                      <p key={space} className="flex gap-3 text-sm font-semibold text-forest-900">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-700" />
                        {space}
                      </p>
                    ))}
                  </div>
                </article>
              </Reveal>
              <Reveal delay={0.1}>
                <article className="min-h-full border border-forest-900/10 bg-forest-950 p-6 text-sand-50 shadow-soft">
                  <h3 className="font-serif text-3xl text-gold-300">Villa Facts</h3>
                  <div className="mt-5 grid gap-4">
                    {originalAccommodationDetails.facts.map((fact) => (
                      <div key={fact.title}>
                        <p className="font-semibold text-sand-50">{fact.title}</p>
                        <p className="mt-1 text-sm leading-6 text-sand-100/74">
                          {fact.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="World-class facilities"
            title="Everything you need for a complete eco-retreat experience."
            intro={originalWebsiteCopy.facilities.description}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {originalFacilityDetails.map((facility, index) => (
              <Reveal key={facility.title} delay={index * 0.04}>
                <article className="group min-h-full overflow-hidden bg-sand-50 shadow-soft">
                  <div className="image-sheen relative aspect-[4/3]">
                    <Image
                      src={facility.image}
                      alt={facility.title}
                      fill
                      sizes="(min-width: 1024px) 25vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-3xl leading-tight text-forest-950">
                      {facility.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-earth-700">
                      {facility.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-base leading-8 text-earth-700">
            {originalWebsiteCopy.facilities.cta}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Room gallery"
            title="A cinematic preview of the accommodation atmosphere."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {galleryImages
              .filter((image) => ["Accommodation", "Pool", "Architecture"].includes(image.category ?? ""))
              .slice(0, 6)
              .map((image) => (
                <Reveal key={image.src}>
                  <div className="group image-sheen relative aspect-[4/5] overflow-hidden shadow-soft">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      <CtaBand title="Register interest for future room, suite, or villa stays." />
    </>
  );
}
