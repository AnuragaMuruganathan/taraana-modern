"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { academy } from "@/data/site";
import { media } from "@/data/images";
import Cta from "@/components/Cta";

const EASE = [0.16, 1, 0.3, 1] as const;

const TICKER = [
  "Kathak",
  "Hindustani Vocal",
  "Tabla",
  "Sitar",
  "Yoga for Dance",
  "Chetpet",
  "Neelankarai",
  "Est. 2015",
];

/**
 * Full-bleed hero: a single image column offset to the right, oversized type
 * overlapping it from the left, and floating meta cards. Deliberately
 * asymmetric — the opposite of the Heritage concept's centred, framed hero.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const typeY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] overflow-hidden bg-paper-100 pb-0 pt-24 sm:pt-28"
    >
      <div aria-hidden="true" className="grain absolute inset-0 opacity-60" />

      <div className="shell relative">
        <div className="relative grid items-start gap-8 lg:grid-cols-12 lg:gap-6">
          {/*
            Image column — a tall, narrow well on the right that the oversized
            type overlaps from the left. `lg:row-start-1` is essential: without
            it the 9-column heading leaves too few free columns for this block
            and the browser pushes it down to a second row.
          */}
          <div className="relative order-1 lg:order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:pt-16">
            {/* The clip-path reveal lives on its own wrapper so it never
                crops the meta card that overhangs the image edge. */}
            <motion.div
              initial={{ clipPath: "inset(12% 0 12% 0)", opacity: 0 }}
              animate={{ clipPath: "inset(0% 0 0% 0)", opacity: 1 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
              className="relative aspect-[4/5] w-full overflow-hidden bg-char-800 sm:aspect-[3/4] lg:aspect-[3/4]"
            >
              <motion.div style={{ y: imgY }} className="absolute -inset-y-10 inset-x-0">
                <Image
                  src={media.kathakContemp04.src}
                  alt={media.kathakContemp04.alt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  placeholder="blur"
                  blurDataURL={media.kathakContemp04.blurDataURL}
                  className="object-cover object-[58%_center]"
                />
              </motion.div>
            </motion.div>

            {/* Floating meta card, overhanging the image edge. */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1 }}
              className="relative z-20 -mt-10 ml-auto max-w-[15rem] bg-paper-50 p-5 shadow-[0_20px_50px_-30px_rgba(20,19,18,0.6)] sm:p-6 lg:-mr-4"
            >
              <p className="font-mono text-[0.625rem] uppercase tracking-label text-rust">
                Chennai · Est. {academy.foundedYear}
              </p>
              <p className="mt-3 font-sans text-[0.875rem] leading-[1.6] text-char-600">
                Kathak · Hindustani Vocal · Tabla &amp; Sitar · Yoga
              </p>
            </motion.div>
          </div>

          {/* ---------- Type column (left, overlapping the image) ---------- */}
          <motion.div
            style={{ y: typeY }}
            className="relative z-10 order-2 lg:order-1 lg:col-span-9 lg:col-start-1 lg:row-start-1"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="label mb-5 flex items-center gap-3 sm:mb-7"
            >
              <span className="h-px w-10 bg-rust" aria-hidden="true" />
              Taraana Academy of Kathak
            </motion.p>

            <h1
              id="hero-heading"
              className="display text-megaSm text-char lg:text-mega"
            >
              {["Where", "tradition", "finds"].map((word, i) => (
                <span key={word} className="block overflow-hidden pb-[0.04em]">
                  <motion.span
                    className="block"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.1 }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  className="block text-rust"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease: EASE, delay: 0.5 }}
                >
                  movement.
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.8 }}
              className="mt-8 max-w-md lg:mt-10 lg:max-w-sm"
            >
              <p className="prose-body text-pretty">{academy.tagline}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Cta href="#practice">Explore courses</Cta>
                <Cta href="#contact" tone="outline">
                  Contact us
                </Cta>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-10 flex items-center justify-between gap-6 pb-8 lg:mt-16"
        >
          <Link
            href="#practice"
            className="group inline-flex items-center gap-3 font-mono text-[0.625rem] uppercase tracking-label text-char-500 transition-colors hover:text-rust"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-char/20 transition-colors group-hover:border-rust">
              <ArrowDown className="h-3.5 w-3.5 animate-nudge" aria-hidden="true" />
            </span>
            Scroll to explore
          </Link>

          <p className="hidden max-w-xs text-right font-mono text-[0.625rem] uppercase leading-relaxed tracking-label text-char-400 sm:block">
            Studios in Chetpet
            <br />&amp; Neelankarai, Chennai
          </p>
        </motion.div>
      </div>

      {/* ---------- Ticker ---------- */}
      <div className="relative border-y border-char/12 bg-paper-200/60 py-3">
        <div className="flex overflow-hidden" aria-hidden="true">
          <div className="flex shrink-0 animate-ticker items-center gap-8 pr-8">
            {Array.from({ length: 2 }).flatMap((_, dup) =>
              TICKER.map((w) => (
                <span
                  key={`${dup}-${w}`}
                  className="flex shrink-0 items-center gap-8 font-mono text-[0.6875rem] uppercase tracking-label text-char-500"
                >
                  {w}
                  <span className="h-1 w-1 rounded-full bg-rust" />
                </span>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
