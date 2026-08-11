import { cn } from "@/lib/utils";

/**
 * Typographic logotype. Set in the display face with a rust accent dot rather
 * than reusing the existing logo file, so the mark belongs to this design
 * system and can be swapped for the official asset later.
 */
export default function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span className={cn("flex items-baseline gap-1.5", className)}>
      <span
        className={cn(
          // Kept small enough that the logotype and the menu button still fit
          // side by side inside the header at 320px.
          "display text-[0.92rem] leading-none tracking-[-0.02em] sm:text-[1.2rem]",
          tone === "light" ? "text-paper-50" : "text-char",
        )}
      >
        TARAANA
      </span>
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-rust"
      />
      <span
        className={cn(
          "hidden font-mono text-[0.5625rem] uppercase tracking-label sm:inline",
          tone === "light" ? "text-paper-100/55" : "text-char-400",
        )}
      >
        Kathak
      </span>
    </span>
  );
}
