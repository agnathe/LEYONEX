"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import type { GalleryItem } from "./content";
import ImageLightbox from "./ImageLightbox";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lx-red";

/** Ek proje görselleri: iki kolonlu ızgara, tıklanınca büyük görüntüleme. */
export default function ProjectGallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {items.map((g, i) => (
          <li key={g.image.src}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${g.title}: büyük görüntüle`}
              className={`group block w-full border border-lx-line-dark bg-lx-ink1 text-left transition-[border-color,transform] ease-brand [transition-duration:250ms] hover:-translate-y-0.5 hover:border-white/50 ${focusRing}`}
            >
              <span className="relative block aspect-[16/10] overflow-hidden bg-lx-ink2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.image.src}
                  alt={g.alt}
                  width={g.image.width}
                  height={g.image.height}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform ease-brand [transition-duration:450ms] group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-lx-ink/85 px-2.5 py-1.5 text-[12px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand size={13} aria-hidden="true" />
                  Büyüt
                </span>
              </span>
              <span className="block px-5 py-4 font-display text-[17px] font-bold text-[#F2F2F2]">
                {g.title}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <ImageLightbox
        images={items.map((g) => ({ ...g.image, alt: g.alt, caption: g.title }))}
        index={open}
        onIndexChange={setOpen}
      />
    </>
  );
}
