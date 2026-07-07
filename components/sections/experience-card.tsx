import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { IconByName } from "@/components/site/icon-map";

export function ExperienceCard({
  title,
  description,
  image,
  icon,
  href = "/experiences"
}: {
  title: string;
  description: string;
  image: string;
  icon: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden bg-sand-50 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-luxury"
    >
      <div className="image-sheen relative aspect-[4/5]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,36,27,0),rgba(13,36,27,0.72))]" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-sand-50">
          <div className="mb-5 grid size-12 place-items-center border border-sand-50/35 bg-forest-950/35 backdrop-blur-sm">
            <IconByName name={icon} className="size-5 text-gold-300" />
          </div>
          <div className="flex items-end justify-between gap-4">
            <h3 className="font-serif text-3xl leading-tight">{title}</h3>
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 shrink-0 text-gold-300 transition group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </div>
        </div>
      </div>
      <p className="px-6 pb-7 pt-5 text-sm leading-7 text-earth-700">
        {description}
      </p>
    </Link>
  );
}
