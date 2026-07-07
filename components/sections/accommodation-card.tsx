import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AccommodationCard({
  title,
  eyebrow,
  description,
  image,
  features
}: {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  features: string[];
}) {
  return (
    <article className="group grid overflow-hidden border border-forest-900/12 bg-sand-50 shadow-soft lg:grid-cols-[0.95fr_1.05fr]">
      <div className="image-sheen relative min-h-[340px]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-7 md:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">
          {eyebrow}
        </p>
        <h3 className="mt-4 font-serif text-4xl leading-tight text-forest-950">
          {title}
        </h3>
        <p className="mt-5 text-base leading-8 text-earth-700">
          {description}
        </p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature} className="flex items-center gap-3 text-sm text-forest-900">
              <span className="grid size-6 place-items-center bg-gold-300/24 text-gold-700">
                <Check aria-hidden="true" className="size-3.5" />
              </span>
              {feature}
            </div>
          ))}
        </div>
        <Button asChild variant="outline" className="mt-8">
          <Link href="/contact">
            Inquire Now <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
