"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { media, type Media } from "@/data/images";
import Marker from "@/components/Marker";
import Rail from "@/components/Rail";
import { LineReveal, Rise } from "@/components/Reveal";

/** Alternating tall/wide tiles give the strip an irregular editorial rhythm. */
const STRIP: Array<{ m: Media; wide?: boolean }> = [
  { m: media.kathakContemp02 },
  { m: media.kathakTatkar, wide: true },
  { m: media.ghungroo01 },
  { m: media.kathakGroup04, wide: true },
  { m: media.stage01 },
  { m: media.tablaDetail01, wide: true },
  { m: media.kathakPortrait03 },
  { m: media.kathakGroup02, wide: true },
  { m: media.sitar01 },
  { m: media.vocal04 },
  { m: media.kathakWide01 },
  { m: media.tanpura01 },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    setIndex((cur) =>
      cur === null ? cur : (cur + dir + STRIP.length) % STRIP.length,
    );
  }, []);

  useEffect(() => {
    if (index === null) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const active = index === null ? null : STRIP[index];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative bg-char-900 py-20 text-paper-100 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="10" label="Gallery" tone="light" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-8">
            <h2 id="gallery-heading" className="display text-giant text-paper-50">
              <LineReveal lines={["In", "practice."]} />
            </h2>
          </Rise>

          <Rise delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="font-sans text-[0.975rem] leading-[1.75] text-paper-100/65 text-pretty">
              Photography from the wider world of Kathak, Hindustani music and
              yoga — placeholders for the academy&apos;s own archive.{" "}
              <span className="text-saffron-400">[Add gallery images]</span>
            </p>
          </Rise>
        </div>
      </div>

      {/* Full-bleed horizontal strip */}
      <div className="mt-14 pl-5 sm:pl-8 lg:mt-20 lg:pl-14">
        <Rail label="Gallery images" tone="light" controlsClassName="pr-5 sm:pr-8 lg:pr-14">
          {STRIP.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setIndex(i);
              }}
              aria-label={`View larger: ${item.m.alt}`}
              className="group relative shrink-0 snap-start overflow-hidden bg-char-800"
              style={{
                width: item.wide ? "clamp(17rem, 42vw, 34rem)" : "clamp(12rem, 26vw, 20rem)",
                aspectRatio: item.wide ? "4 / 3" : "3 / 4",
              }}
            >
              <Image
                src={item.m.src}
                alt={item.m.alt}
                fill
                sizes="(max-width: 767px) 60vw, 40vw"
                placeholder="blur"
                blurDataURL={item.m.blurDataURL}
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-char-900/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </button>
          ))}
        </Rail>
      </div>

      {/* ---------------- Lightbox ---------------- */}
      <AnimatePresence>
        {active ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-char-900/97 p-4 sm:p-8"
            onClick={close}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-paper-50/25 text-paper-50 transition-colors hover:bg-paper-50 hover:text-char sm:right-8 sm:top-8"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-paper-50/20 text-paper-50 transition-colors hover:bg-paper-50 hover:text-char sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-paper-50/20 text-paper-50 transition-colors hover:bg-paper-50 hover:text-char sm:right-8"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.m.src}
                alt={active.m.alt}
                width={active.m.width}
                height={active.m.height}
                sizes="(max-width: 1023px) 92vw, 64rem"
                placeholder="blur"
                blurDataURL={active.m.blurDataURL}
                className="mx-auto max-h-[72vh] w-auto object-contain"
              />
              <figcaption className="mx-auto mt-5 max-w-2xl text-center">
                <span className="block font-sans text-[0.85rem] leading-relaxed text-paper-100/70">
                  {active.m.alt}
                </span>
                <span className="mt-2 block font-mono text-[0.625rem] uppercase tracking-label text-saffron-400">
                  {(index ?? 0) + 1} / {STRIP.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
