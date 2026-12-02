"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { GalleryType } from "../types";

interface PropsType {
  photos: GalleryType[];
  title?: string;
  subtitle?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function Gallery({ photos }: PropsType) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const total = photos.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % total)),
    [total],
  );
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + total) % total)),
    [total],
  );

  // Keyboard controls + scroll lock while the lightbox is open
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, next, prev]);

  const active = openIndex !== null ? photos[openIndex] : null;

  const item = {
    hidden: {
      clipPath: reduceMotion ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
      opacity: reduceMotion ? 0 : 1,
    },
    visible: { clipPath: "inset(0 0 0% 0)", opacity: 1 },
  };

  return (
    <div className="">
      <div className="mx-auto max-w-6xl px-2">
        {total === 0 ? (
          <p className="mt-12 text-muted-foreground">No photos yet.</p>
        ) : (
          <ul className="group/grid mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {photos.map((photo, i) => (
              <motion.li
                key={photo.id}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  margin: "0px 0px -60px 0px",
                  amount: 0.1,
                }}
                className={cn(
                  "lg:[&:nth-child(4n+2)]:translate-y-8 lg:[&:nth-child(4n+4)]:translate-y-8",
                )}
              >
                <motion.div
                  variants={item}
                  transition={{
                    duration: 0.8,
                    ease: EASE,
                    delay: (i % 4) * 0.08,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    aria-label={`Open photo ${i + 1} of ${total}`}
                    className={cn(
                      "group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted",
                      "transition-opacity duration-300 group-hover/grid:opacity-60 hover:!opacity-100",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    )}
                  >
                    {openIndex !== i && (
                      <motion.div
                        layoutId={`gallery-${photo.id}`}
                        className="absolute inset-0"
                        transition={{ duration: 0.5, ease: EASE }}
                      >
                        <Image
                          src={photo.photo.replace(
                            "/upload/",
                            "/upload/c_fill,w_800,h_1000,g_face,q_auto:best,f_auto/",
                          )}
                          alt={`Gallery photo ${i + 1}`}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </motion.div>
                    )}
                  </button>
                  <p className="mt-3 text-center text-sm font-medium text-primary">
                    {photo.name}
                  </p>
                </motion.div>
              </motion.li>
            ))}
          </ul>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && openIndex !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="size-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:left-6"
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:right-6"
            >
              <ChevronRight className="size-5" />
            </button>

            <motion.div
              layoutId={`gallery-${active.id}`}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              drag={reduceMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) next();
                else if (info.offset.x > 80) prev();
              }}
              className="relative aspect-[4/5] max-h-[80vh] w-full max-w-md overflow-hidden rounded-2xl bg-muted shadow-2xl"
            >
              <Image
                src={active.photo}
                alt={`Gallery photo ${openIndex + 1}`}
                fill
                sizes="(min-width: 768px) 448px, 90vw"
                className="pointer-events-none object-cover"
                priority
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/80"
            >
              {openIndex + 1} / {total}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;
