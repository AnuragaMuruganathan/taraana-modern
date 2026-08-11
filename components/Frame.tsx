"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Media } from "@/data/images";
import { inView, wipe } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Photography wrapper: fixed ratio (no layout shift), blur placeholder from the
 * asset manifest, correct responsive `sizes`, and a slow scale-settle reveal.
 */
export default function Frame({
  media,
  sizes,
  className,
  imgClassName,
  priority = false,
  ratio = "aspect-[4/5]",
  reveal = true,
  scrim = false,
  objectPosition,
}: {
  media: Media;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  ratio?: string;
  reveal?: boolean;
  /** Dark gradient for when type sits over the image. */
  scrim?: boolean;
  objectPosition?: string;
}) {
  const img = (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      placeholder="blur"
      blurDataURL={media.blurDataURL}
      className={cn("object-cover", imgClassName)}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );

  return (
    <div className={cn("relative overflow-hidden bg-paper-300", ratio, className)}>
      {reveal ? (
        <motion.div
          className="absolute inset-0"
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={wipe}
        >
          {img}
        </motion.div>
      ) : (
        img
      )}

      {scrim ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-char-900/85 via-char-900/25 to-char-900/10"
        />
      ) : null}
    </div>
  );
}
