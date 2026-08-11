import type { Variants } from "framer-motion";

/**
 * Motion vocabulary for the Modern Art House concept.
 *
 * Where the Heritage concept eases things gently into place, this one uses
 * sharper, more mechanical timing — closer to an editorial page turning.
 *
 * Reduced motion is handled globally by `MotionProvider`
 * (`MotionConfig reducedMotion="user"`), which strips transforms and leaves
 * opacity, plus the CSS media query in `globals.css`.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export const rise: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

/** Wipe used on full-bleed imagery. */
export const wipe: Variants = {
  hidden: { opacity: 0, scale: 1.08 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.3, ease: EASE } },
};

/**
 * Clipped line slide. Applied to the inner line; the scroll trigger must sit
 * on the unclipped parent (see `LineReveal`) or the observer would measure
 * zero visible area and never fire.
 */
export const lineSlide: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

export const group = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});

export const inView = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -60px 0px",
} as const;
