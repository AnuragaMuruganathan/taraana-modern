"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { courses } from "@/data/site";
import { media, type Media } from "@/data/images";
import Marker from "@/components/Marker";
import { LineReveal, Rise } from "@/components/Reveal";

const COURSE_MEDIA: Record<string, Media> = {
  kathak: media.kathakPortrait02,
  "hindustani-vocal": media.vocal06,
  "tabla-sitar": media.tablaDetail01,
  yoga: media.yogaDancer01,
};

/** Where each index row links to further down the page. */
const COURSE_ANCHOR: Record<string, string> = {
  kathak: "#kathak",
  "hindustani-vocal": "#music",
  "tabla-sitar": "#music",
  yoga: "#yoga",
};

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The four disciplines as an editorial index.
 *
 * On pointer devices, hovering a row swaps a large preview image beside the
 * list. On touch and at small widths the preview is hidden and each row shows
 * its own thumbnail instead, so nothing depends on hover being available.
 */
export default function Practice() {
  const [active, setActive] = useState<string>(courses[0].id);

  return (
    <section
      id="practice"
      aria-labelledby="practice-heading"
      className="relative bg-paper-100 py-20 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="01" label="The art we practice" />

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Rise className="lg:col-span-8">
            <h2 id="practice-heading" className="display text-giant text-char">
              <LineReveal lines={["Four", "disciplines,", "one floor."]} />
            </h2>
          </Rise>

          <Rise delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="prose-body text-pretty">
              Group classes and personalised one-on-one sessions across every
              level and age group — taught by faculty who trained in this studio
              first.
            </p>
          </Rise>
        </div>

        {/* ---------------- Index + preview ---------------- */}
        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ul className="border-t border-char/15">
              {courses.map((course, i) => (
                <li key={course.id} className="border-b border-char/15">
                  <Link
                    href={COURSE_ANCHOR[course.id]}
                    onMouseEnter={() => setActive(course.id)}
                    onFocus={() => setActive(course.id)}
                    className="group flex items-start gap-4 py-7 sm:gap-7 sm:py-9"
                  >
                    <span className="mt-2 font-mono text-[0.625rem] tracking-label text-rust">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Thumbnail — the only preview on touch / small screens. */}
                    <span className="relative h-16 w-14 shrink-0 overflow-hidden bg-paper-300 sm:h-20 sm:w-16 lg:hidden">
                      <Image
                        src={COURSE_MEDIA[course.id].src}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="64px"
                        placeholder="blur"
                        blurDataURL={COURSE_MEDIA[course.id].blurDataURL}
                        className="object-cover"
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        {/* Sized so the longest title ("Hindustani Vocal")
                            still fits beside the row thumbnail at 375px. */}
                        <span className="display text-[1.15rem] leading-none text-char transition-colors duration-300 group-hover:text-rust sm:text-[2rem] lg:text-[2.75rem]">
                          {course.title}
                        </span>
                        <span className="font-mono text-[0.625rem] uppercase tracking-label text-char-400">
                          {course.kicker}
                        </span>
                      </span>

                      <span className="mt-3 block max-w-lg font-sans text-[0.9rem] leading-[1.7] text-char-500 text-pretty">
                        {course.summary}
                      </span>

                      <span className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                        {course.details.map((d) => (
                          <span
                            key={d}
                            className="font-mono text-[0.625rem] uppercase tracking-label text-char-400"
                          >
                            — {d}
                          </span>
                        ))}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="mt-2 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-char/15 text-char-400 transition-colors duration-300 group-hover:border-rust group-hover:bg-rust group-hover:text-paper-50 lg:flex"
                    >
                      ↗
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sticky hover preview — pointer devices, large screens only. */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-paper-300">
                <AnimatePresence mode="wait">
                  {courses.map((c) =>
                    c.id === active ? (
                      <motion.div
                        key={c.id}
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={COURSE_MEDIA[c.id].src}
                          alt={COURSE_MEDIA[c.id].alt}
                          fill
                          sizes="40vw"
                          placeholder="blur"
                          blurDataURL={COURSE_MEDIA[c.id].blurDataURL}
                          className="object-cover"
                        />
                      </motion.div>
                    ) : null,
                  )}
                </AnimatePresence>
              </div>

              <p className="mt-4 font-mono text-[0.625rem] uppercase tracking-label text-char-400">
                {courses.find((c) => c.id === active)?.title} —{" "}
                {courses.find((c) => c.id === active)?.kicker}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
