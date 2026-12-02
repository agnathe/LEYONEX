"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import type { ReferenceProject } from "./content";
import ImageLightbox from "./ImageLightbox";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lx-red";

/** Bir referans firma: solda firma bilgisi, sağda üç görsellik mozaik. Görsele tıklanınca büyür. */
export default function ReferenceShowcase({
  project,
  position,
  total,
}: {
  project: ReferenceProject;
  position: number;
  total: number;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const headingId = `referans-${project.slug}-baslik`;

  return (
    <article
      id={`referans-${project.slug}`}
      aria-labelledby={headingId}
      className="grid scroll-mt-28 gap-8 border-t border-lx-line-dark pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-16"
    >
      <div className="lg:col-span-4">
        <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-lx-muted-dark">
          <span className="tabular-nums text-lx-red">
            {String(position).padStart(2, "0")}
          </span>{" "}
          / {String(total).padStart(2, "0")}
        </p>
        <h2
          id={headingId}
          className="mt-4 text-balance font-display text-[clamp(26px,2.4vw,34px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#F2F2F2]"
        >
          {project.client}
        </h2>
        <p className="mt-4 text-pretty text-[16px] leading-relaxed text-lx-muted-dark">
          {project.title}
        </p>
      </div>

      <ul className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:grid-rows-2 lg:col-span-8">
        {project.images.map((image, i) => (
          <li
            key={image.src}
            className={i === 0 ? "col-span-2 sm:row-span-2" : undefined}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${project.client}, görsel ${i + 1}: büyük görüntüle`}
              className={`group relative block h-full w-full overflow-hidden border border-lx-line-dark bg-lx-ink2 transition-colors hover:border-white/50 ${focusRing}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                className="aspect-[16/9] h-full w-full object-cover transition-transform ease-brand [transition-duration:450ms] group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-lx-ink/85 px-2.5 py-1.5 text-[12px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand size={13} aria-hidden="true" />
                Büyüt
              </span>
            </button>
          </li>
        ))}
      </ul>

      <ImageLightbox
        images={project.images}
        title={project.client}
        index={open}
        onIndexChange={setOpen}
      />
    </article>
  );
}
