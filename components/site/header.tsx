"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { routes, siteConfig } from "@/lib/site-data";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => setOpen(false), [pathname]);

  const updateTheme = useCallback(() => {
    const samplePoints = [
      { x: window.innerWidth / 2, y: 120 },
      { x: Math.min(window.innerWidth - 24, 420), y: 120 },
      { x: window.innerWidth / 2, y: 160 }
    ];

    for (const point of samplePoints) {
      const element = document.elementFromPoint(point.x, point.y);
      const surface = element?.closest<HTMLElement>(
        "[data-nav-theme], section, footer"
      );

      if (!surface) {
        continue;
      }

      const explicitTheme = surface.dataset.navTheme;
      if (explicitTheme === "dark" || explicitTheme === "light") {
        setTheme(explicitTheme);
        return;
      }

      const className =
        typeof surface.className === "string" ? surface.className : "";
      const darkSurface =
        className.includes("bg-forest") ||
        className.includes("bg-earth") ||
        className.includes("text-sand-50");

      setTheme(darkSurface ? "dark" : "light");
      return;
    }

    setTheme("light");
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScrollOrResize = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateTheme);
    };

    updateTheme();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [pathname, updateTheme]);

  const navRoutes = routes.filter((route) => route.href !== "/contact");
  const darkTheme = theme === "dark";

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 border-b shadow-soft backdrop-blur-xl transition duration-300",
        darkTheme
          ? "border-sand-50/10 bg-forest-950/10 text-sand-50"
          : "border-forest-900/10 bg-sand-50/90 text-forest-950"
      )}
    >
      <div className="container-luxury flex h-20 items-center justify-between gap-5">
        <Link href="/" className="focus-ring flex items-center gap-3">
          <Image
            src={siteConfig.logo}
            alt="Paddy's Paradise logo"
            width={72}
            height={64}
            priority
            className="h-14 w-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.28)]"
          />
          <span className="hidden sm:block">
            <span className="block font-serif text-xl leading-none">
              Paddy&apos;s Paradise
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navRoutes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "focus-ring text-xs font-bold uppercase tracking-[0.13em] transition hover:text-gold-600",
                pathname === route.href && "text-gold-600"
              )}
            >
              {route.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant={darkTheme ? "gold" : "outline"} size="sm">
            <Link href="/contact">Opening Inquiry</Link>
          </Button>
        </div>

        <button
          type="button"
          className="focus-ring grid size-11 place-items-center border border-current/25 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-sand-50/10 bg-forest-950 px-4 pb-6 pt-3 text-sand-50 shadow-soft lg:hidden"
        >
          <nav className="container-luxury grid gap-1" aria-label="Mobile">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "focus-ring flex min-h-12 items-center justify-between border-b border-sand-50/10 text-sm font-semibold uppercase tracking-[0.12em] transition hover:text-gold-300",
                  pathname === route.href && "text-gold-300"
                )}
              >
                {route.label}
              </Link>
            ))}
          </nav>
          <div className="container-luxury mt-5">
            <Button asChild variant="gold" className="w-full">
              <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp Inquiry
              </a>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
