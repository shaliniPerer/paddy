import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className={cn("eyebrow", align === "center" && "justify-center")}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-4 font-serif text-4xl leading-tight text-forest-950 md:text-5xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-5 text-base leading-8 text-earth-700 md:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
