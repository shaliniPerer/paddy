import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { originalWebsiteCopy, routes, siteConfig } from "@/lib/site-data";

export function Footer() {
  return (
    <footer data-nav-theme="dark" className="bg-forest-950 text-sand-50">
      <div className="container-luxury grid gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <Image
            src={siteConfig.logo}
            alt="Paddy's Paradise logo"
            width={150}
            height={132}
            className="mb-6 h-28 w-auto drop-shadow-[0_18px_35px_rgba(0,0,0,0.32)]"
          />
          <p className="font-serif text-4xl">Paddy&apos;s Paradise</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-sand-100/75">
            A refined eco-agri retreat in Sri Lanka where luxury villa living,
            wellness, biodiversity, and restorative landscape design meet.
          </p>
          <div className="mt-7 flex gap-3">
            {[Facebook, Instagram, Youtube].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label="Social media"
                className="focus-ring grid size-11 place-items-center border border-sand-50/20 text-sand-100 transition hover:border-gold-500 hover:text-gold-300"
              >
                <Icon aria-hidden="true" className="size-4" />
              </a>
            ))}
          </div>
          <div className="mt-8 border border-sand-50/14 bg-sand-50/8 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
              {originalWebsiteCopy.contact.newsletter}
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <label className="sr-only" htmlFor="footer-newsletter-email">
                Email
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                placeholder="Email"
                className="min-h-11 flex-1 border border-sand-50/14 bg-forest-950/45 px-3 text-sm text-sand-50 outline-none transition placeholder:text-sand-100/45 focus:border-gold-300"
              />
              <Button asChild variant="gold" className="min-h-11">
                <Link href="/contact">Subscribe Now</Link>
              </Button>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
            Explore
          </h2>
          <ul className="mt-6 grid gap-3 text-sm text-sand-100/78">
            {routes.slice(0, 6).map((route) => (
              <li key={route.href}>
                <Link className="transition hover:text-gold-300" href={route.href}>
                  {route.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
            Retreats
          </h2>
          <ul className="mt-6 grid gap-3 text-sm text-sand-100/78">
            {[
              "Luxury Accommodation",
              "Agro Tourism",
              "Bird Watching",
              "Ayurveda Wellness",
              "Photography Trails",
              "Private Events"
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
            Get In Touch
          </h2>
          <ul className="mt-6 grid gap-4 text-sm text-sand-100/78">
            <li className="flex gap-3">
              <Phone
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-gold-300"
              />
              <span>
                {siteConfig.phonePrimary} / {siteConfig.phoneSecondary}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-gold-300"
              />
              <span>{siteConfig.email}</span>
            </li>
            <li className="flex gap-3">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-gold-300"
              />
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-gold-300"
              >
                {siteConfig.address}
              </a>
            </li>
          </ul>
          <Button asChild variant="gold" className="mt-7">
            <Link href="/contact">Opening Inquiry</Link>
          </Button>
        </div>
      </div>
      <div className="border-t border-sand-50/10 py-6">
        <div className="container-luxury flex flex-col gap-3 text-xs text-sand-100/55 md:flex-row md:items-center md:justify-between">
          <span>Copyright 2026 Paddy&apos;s Paradise. All rights reserved.</span>
          <span>
            Digital Solutions by{" "}
            <a
              href="https://www.clickinmo.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-gold-300 transition hover:text-gold-500"
            >
              Click Inmo Pvt Ltd.
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
