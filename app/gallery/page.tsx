import type { Metadata } from "next";
import { CtaBand } from "@/components/site/cta-band";
import { LightboxGallery } from "@/components/features/lightbox-gallery";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { galleryCategoryCopy, imageBank, originalWebsiteCopy, seoPages } from "@/lib/site-data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  ...seoPages.gallery,
  path: "/gallery",
  image: imageBank.drone
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Experience Gallery"
        intro={originalWebsiteCopy.gallery.description}
        image={imageBank.drone}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Visual archive"
            title={originalWebsiteCopy.gallery.title}
            intro="Use this structure for accommodation, pool, nature, birds, architecture, drone photography, experiences, and construction progress."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {galleryCategoryCopy.map((category) => (
              <span
                key={category}
                className="border border-forest-900/12 bg-sand-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-forest-950 shadow-soft"
              >
                {category}
              </span>
            ))}
          </div>
          <div className="mt-10">
            <LightboxGallery />
          </div>
        </div>
      </section>

      <CtaBand title="Imagine your retreat through the landscape first." />
    </>
  );
}
