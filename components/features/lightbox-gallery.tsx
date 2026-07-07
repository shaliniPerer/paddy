"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { galleryImages } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Accommodation",
  "Pool",
  "Nature",
  "Birds",
  "Architecture",
  "Drone Photography",
  "Experiences",
  "Construction Progress"
];

export function LightboxGallery() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);

  const images = useMemo(() => {
    if (category === "All") return galleryImages;
    return galleryImages.filter((image) => image.category === category);
  }, [category]);

  const selectedImage = selected === null ? null : images[selected];

  return (
    <div>
      <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-5">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setCategory(item);
              setSelected(null);
            }}
            className={cn(
              "focus-ring shrink-0 border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition",
              category === item
                ? "border-forest-900 bg-forest-900 text-sand-50"
                : "border-forest-900/15 bg-sand-50 text-forest-950 hover:border-gold-600"
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {images.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            onClick={() => setSelected(index)}
            className="group mb-5 block w-full break-inside-avoid overflow-hidden bg-sand-50 text-left shadow-soft"
          >
            <div className={cn("image-sheen relative", index % 3 === 0 ? "aspect-[4/5]" : "aspect-[5/4]")}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-gold-700">
                {image.category}
              </p>
              <p className="mt-1 text-sm text-earth-700">{image.alt}</p>
            </div>
          </button>
        ))}
      </div>

      <Dialog.Root open={selectedImage !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-forest-950/88 backdrop-blur-sm" />
          <Dialog.Content className="fixed inset-x-4 top-1/2 z-[90] mx-auto max-w-6xl -translate-y-1/2 bg-sand-50 p-3 shadow-luxury">
            <Dialog.Title className="sr-only">
              Gallery image preview
            </Dialog.Title>
            {selectedImage ? (
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-forest-950">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>
                <p className="px-2 pb-1 pt-3 text-sm text-earth-700">
                  {selectedImage.alt}
                </p>
              </div>
            ) : null}
            <Dialog.Close className="focus-ring absolute right-4 top-4 grid size-10 place-items-center bg-sand-50 text-forest-950 shadow-soft">
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close gallery preview</span>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
