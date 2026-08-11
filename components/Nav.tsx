"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { contact } from "@/data/site";
import { MENU_LINKS, NAV_LINKS } from "@/data/nav";
import { media, type Media } from "@/data/images";
import { cn, telHref } from "@/lib/utils";
import Logo from "./Logo";

/** Each menu entry previews an image on hover — the art-house index device. */
const PREVIEW: Record<string, Media> = {
  "#about": media.kathakGroup01,
  "#practice": media.kathakContemp01,
  "#kathak": media.kathakPortrait02,
  "#music": media.tanpura01,
  "#yoga": media.yogaDancer01,
  "#founder": media.kathakContemp02,
  "#faculty": media.kathakGroup04,
  "#events": media.stage02,
  "#gallery": media.kathakTatkar,
  "#contact": media.sitar01,
};

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll, close on Escape, trap Tab focus while the overlay is open.
  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      const f = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (f.length === 0) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const preview = hovered ? PREVIEW[hovered] : null;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid && !open
            ? "border-b border-char/10 bg-paper-100/85 backdrop-blur-lg"
            : "bg-transparent",
        )}
      >
        <div className="shell flex items-center justify-between py-4 sm:py-5">
          <Link href="#top" aria-label="Taraana Academy of Kathak — back to top">
            <Logo tone={open ? "light" : "dark"} />
          </Link>

          {/* Condensed inline nav from large screens up. */}
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.slice(0, 5).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-mono text-[0.6875rem] uppercase tracking-label text-char-500 transition-colors hover:text-rust"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="#contact"
              className="hidden rounded-full bg-char px-6 py-3 font-mono text-[0.6875rem] uppercase tracking-label text-paper-50 transition-colors hover:bg-rust sm:inline-block"
            >
              Enquire
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="overlay-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "flex h-11 items-center gap-2.5 rounded-full border px-4 font-mono text-[0.6875rem] uppercase tracking-label transition-colors sm:px-5",
                open
                  ? "border-paper-50/35 text-paper-50 hover:bg-paper-50 hover:text-char"
                  : "border-char/25 text-char hover:border-char hover:bg-char hover:text-paper-50",
              )}
            >
              {open ? "Close" : "Menu"}
              <span className="flex flex-col gap-[3px]" aria-hidden="true">
                <span
                  className={cn(
                    "block h-px w-4 bg-current transition-transform duration-300",
                    open && "translate-y-[4px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "block h-px w-4 bg-current transition-transform duration-300",
                    open && "-translate-y-0 -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ---------------- Fullscreen overlay ---------------- */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="overlay-menu"
            ref={panelRef}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-char-900 pt-20 text-paper-50 sm:pt-24"
          >
            <div className="shell grid flex-1 gap-8 overflow-y-auto pb-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
              <nav aria-label="Overlay" className="pt-4">
                <ul>
                  {MENU_LINKS.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.16 + i * 0.035,
                        duration: 0.55,
                        ease: EASE,
                      }}
                      className="border-b border-paper-50/10"
                      onMouseEnter={() => setHovered(item.href)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        onFocus={() => setHovered(item.href)}
                        className="group flex items-baseline gap-4 py-2.5 sm:gap-6 sm:py-3"
                      >
                        <span className="font-mono text-[0.625rem] tracking-label text-saffron-400">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="display text-[1.75rem] leading-none text-paper-50 transition-colors duration-300 group-hover:text-rust sm:text-[2.5rem] lg:text-[3rem]">
                          {item.label}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Hover preview + direct contact */}
              <div className="flex flex-col justify-between gap-8">
                <div className="relative hidden aspect-[4/5] w-full overflow-hidden bg-char-800 lg:block">
                  <AnimatePresence mode="wait">
                    {preview ? (
                      <motion.div
                        key={preview.src}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={preview.src}
                          alt=""
                          aria-hidden="true"
                          fill
                          sizes="30vw"
                          placeholder="blur"
                          blurDataURL={preview.blurDataURL}
                          className="object-cover"
                        />
                      </motion.div>
                    ) : (
                      <div className="absolute inset-0 flex items-end p-7">
                        <p className="font-mono text-[0.6875rem] uppercase tracking-label text-paper-100/40">
                          Hover an entry
                        </p>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="border-t border-paper-50/15 pt-6">
                  <p className="font-mono text-[0.625rem] uppercase tracking-label text-paper-100/50">
                    Direct
                  </p>
                  <ul className="mt-4 space-y-2">
                    {contact.phones.map((p) => (
                      <li key={p}>
                        <a
                          href={telHref(p)}
                          className="font-sans text-base text-paper-100/85 transition-colors hover:text-rust"
                        >
                          {p}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href={`mailto:${contact.email}`}
                        className="break-all font-sans text-base text-paper-100/85 transition-colors hover:text-rust"
                      >
                        {contact.email}
                      </a>
                    </li>
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                    {[contact.instagram, contact.facebook, contact.youtube].map(
                      (s) => (
                        <a
                          key={s.url}
                          href={s.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="font-mono text-[0.625rem] uppercase tracking-label text-paper-100/50 transition-colors hover:text-saffron-400"
                        >
                          {s.handle}
                        </a>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
