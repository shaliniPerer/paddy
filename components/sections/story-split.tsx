import { ParallaxImage } from "@/components/sections/parallax-image";
import { SectionHeading } from "@/components/site/section-heading";
import { cn } from "@/lib/utils";

export function StorySplit({
  eyebrow,
  title,
  intro,
  image,
  alt,
  children,
  reverse = false
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  alt: string;
  children?: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <section className="section-padding">
      <div
        className={cn(
          "container-luxury grid gap-10 lg:grid-cols-2 lg:items-center",
          reverse && "lg:[&>*:first-child]:order-2"
        )}
      >
        <ParallaxImage
          src={image}
          alt={alt}
          className="min-h-[520px] shadow-luxury"
        />
        <div>
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
