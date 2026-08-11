"use client";

import { motion } from "framer-motion";
import { group, inView, lineSlide, rise } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Scroll-triggered rise. Degrades to a plain fade under reduced motion. */
export function Rise({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header" | "figure";
}) {
  const Comp = motion[as];
  return (
    <Comp
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={rise}
      transition={{ delay }}
      className={className}
    >
      {children}
    </Comp>
  );
}

/** Staggers `RiseItem` children into view. */
export function RiseGroup({
  children,
  className,
  delayChildren = 0,
  staggerChildren = 0.08,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
  as?: "div" | "ul" | "ol" | "section";
}) {
  const Comp = motion[as];
  return (
    <Comp
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={group(delayChildren, staggerChildren)}
      className={className}
    >
      {children}
    </Comp>
  );
}

export function RiseItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article" | "figure";
}) {
  const Comp = motion[as];
  return (
    <Comp variants={rise} className={className}>
      {children}
    </Comp>
  );
}

/**
 * Oversized display headings, revealed a line at a time.
 *
 * The trigger sits on the outer (unclipped) wrapper on purpose: the inner line
 * starts translated fully outside its `overflow-hidden` parent, so observing
 * the line itself would measure zero visible area and the reveal could never
 * fire. Under `prefers-reduced-motion` the transform is dropped and lines
 * simply render in place.
 */
export function LineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  return (
    <span className={cn("block", className)}>
      {lines.map((line, i) => (
        <motion.span
          key={i}
          className="block overflow-hidden pb-[0.06em]"
          initial="hidden"
          whileInView="show"
          viewport={inView}
        >
          <motion.span
            className={cn("block", lineClassName)}
            variants={lineSlide}
            transition={{ delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}
