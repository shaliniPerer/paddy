import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Construction, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { WeatherWidget } from "@/components/features/weather-widget";
import { imageBank, originalWebsiteCopy, seoPages, siteConfig } from "@/lib/site-data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  ...seoPages.contact,
  path: "/contact",
  image: imageBank.after
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Plan your visit to Paddy's Paradise."
        intro={`${originalWebsiteCopy.contact.description} Paddy's Paradise is currently under construction and not yet open for reservations. Contact the team for opening updates, future stay interest, retreat inquiries, and project information.`}
        image={imageBank.after}
      />

      <section className="section-padding">
        <div className="container-luxury grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div>
              <div className="mb-8 border border-gold-600/35 bg-gold-300/18 p-6 shadow-soft">
                <div className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center bg-forest-950 text-gold-300">
                    <Construction aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">
                      Opening notice
                    </p>
                    <h2 className="mt-2 font-serif text-3xl leading-tight text-forest-950">
                      Currently under construction
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-earth-700">
                      Paddy&apos;s Paradise is not open for reservations yet.
                      Please use this page to register interest, request
                      construction progress updates, or ask about future
                      accommodation and experience availability.
                    </p>
                  </div>
                </div>
              </div>
              <SectionHeading
                eyebrow="Inquiry"
                title={originalWebsiteCopy.contact.title}
                intro="Use this form for opening updates, future accommodation interest, experiences, private retreats, sustainability visits, media inquiries, and construction progress requests."
              />
              <p className="mt-5 max-w-xl text-sm leading-7 text-earth-700">
                {originalWebsiteCopy.contact.support}
              </p>
              <div className="mt-8 grid gap-4">
                {[
                  { icon: Phone, label: "Phone", value: `${siteConfig.phonePrimary} / ${siteConfig.phoneSecondary}` },
                  { icon: Mail, label: "Email", value: siteConfig.email },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: siteConfig.shortAddress,
                    href: siteConfig.googleMapsUrl
                  }
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4 border border-forest-900/10 bg-sand-50 p-5 shadow-soft">
                    <span className="grid size-11 shrink-0 place-items-center bg-gold-300/24 text-gold-700">
                      <Icon
                        aria-hidden="true"
                        className="size-5"
                      />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-earth-700">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 block text-sm leading-7 text-forest-950 underline decoration-gold-600/40 underline-offset-4 transition hover:text-gold-700"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm leading-7 text-forest-950">
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <Button asChild variant="gold" className="mt-6">
                <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" className="size-4" />
                  WhatsApp Paddy&apos;s Paradise
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form className="border border-forest-900/12 bg-sand-50 p-6 shadow-luxury md:p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="text-sm font-semibold text-forest-950">
                  First Name
                  <Input className="mt-2" name="firstName" placeholder="Your first name" autoComplete="given-name" />
                </label>
                <label className="text-sm font-semibold text-forest-950">
                  Last Name
                  <Input className="mt-2" name="lastName" placeholder="Your last name" autoComplete="family-name" />
                </label>
                <label className="text-sm font-semibold text-forest-950">
                  Email
                  <Input className="mt-2" type="email" name="email" placeholder="you@example.com" autoComplete="email" />
                </label>
                <label className="text-sm font-semibold text-forest-950">
                  Mobile Number
                  <Input className="mt-2" name="phone" placeholder="+94" autoComplete="tel" />
                </label>
                <label className="text-sm font-semibold text-forest-950 md:col-span-2">
                  Interest
                  <Input className="mt-2" name="interest" placeholder="Opening update, future villa stay, wellness retreat, bird watching..." />
                </label>
                <label className="text-sm font-semibold text-forest-950 md:col-span-2">
                  Message
                  <Textarea className="mt-2" name="message" placeholder="Share your future visit plans, preferred experience, guest count, or questions about the construction journey." />
                </label>
              </div>
              <Button type="submit" variant="primary" className="mt-6 w-full md:w-auto">
                Submit Interest
              </Button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20">
        <div className="container-luxury grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden border border-forest-900/12 bg-sand-50 p-2 shadow-luxury">
            <iframe
              title="Paddy's Paradise map"
              src={siteConfig.googleMapsEmbed}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="grid gap-5">
            <WeatherWidget />
            <div className="border border-forest-900/12 bg-forest-950 p-7 text-sand-50 shadow-soft">
              <div className="flex items-center gap-3">
                <Clock aria-hidden="true" className="size-5 text-gold-300" />
                <h2 className="font-serif text-3xl">Opening Updates</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-sand-100/74">
                Reservations are not open yet while the retreat is under
                construction. For the fastest response, send your future visit
                interest or project inquiry through WhatsApp.
              </p>
              <Button asChild variant="gold" className="mt-6">
                <Link href={siteConfig.whatsapp}>Ask For Opening Updates</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
