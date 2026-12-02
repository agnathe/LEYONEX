"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lx-red";

export interface LightboxImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Pencere başlığı; verilmezse `title` kullanılır. */
  caption?: string;
}

/** Tam ekran görsel görüntüleme: ok tuşları ve düğmelerle görseller arasında gezilir. */
export default function ImageLightbox({
  images,
  title,
  index,
  onIndexChange,
}: {
  images: LightboxImage[];
  title?: string;
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const image = index === null ? null : images[index];
  const step = (delta: number) =>
    index !== null &&
    onIndexChange((index + delta + images.length) % images.length);
  const many = images.length > 1;

  return (
    <DialogPrimitive.Root
      open={image !== null}
      onOpenChange={(o) => !o && onIndexChange(null)}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-lx-ink" />
        <DialogPrimitive.Content
          className="fixed inset-0 z-[60] flex flex-col bg-lx-ink text-white focus:outline-none"
          onKeyDown={(e) => {
            if (!many) return;
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          {image && index !== null && (
            <div className="container mx-auto flex h-full flex-col px-4 py-6 md:px-6">
              <div className="flex items-center justify-between gap-6">
                <div className="flex items-baseline gap-4">
                  <DialogPrimitive.Title className="font-display text-[clamp(20px,2vw,28px)] font-bold text-[#F2F2F2]">
                    {image.caption ?? title}
                  </DialogPrimitive.Title>
                  {many && (
                    <span className="text-[13px] font-semibold tabular-nums text-lx-muted-dark">
                      {index + 1} / {images.length}
                    </span>
                  )}
                </div>
                <DialogPrimitive.Description className="sr-only">
                  {image.alt}
                </DialogPrimitive.Description>
                <DialogPrimitive.Close
                  aria-label="Kapat"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center border border-lx-line-dark transition-colors hover:border-white ${focusRing}`}
                >
                  <X size={20} aria-hidden="true" />
                </DialogPrimitive.Close>
              </div>
              <div className="relative mt-5 flex min-h-0 flex-1 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="max-h-full max-w-full object-contain duration-300 animate-in fade-in-0"
                />
                {many && (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Önceki görsel"
                      className={`absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-lx-ink/80 transition-colors hover:bg-lx-red ${focusRing}`}
                    >
                      <ArrowLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Sonraki görsel"
                      className={`absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-lx-ink/80 transition-colors hover:bg-lx-red ${focusRing}`}
                    >
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
