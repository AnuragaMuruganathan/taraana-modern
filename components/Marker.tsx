import { cn } from "@/lib/utils";

/**
 * Section marker: a monospace index number and label separated by a rule.
 * This replaces the centred heading block of the Heritage concept — here
 * everything is left-aligned and annotated like an editorial contents page.
 */
export default function Marker({
  index,
  label,
  className,
  tone = "dark",
}: {
  index: string;
  label: string;
  className?: string;
  /** `dark` = charcoal on paper; `light` = paper on charcoal. */
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 border-t pt-4",
        tone === "light" ? "border-paper-50/25" : "border-char/15",
        className,
      )}
    >
      <span
        className={cn(
          "font-mono text-[0.625rem] tracking-label",
          tone === "light" ? "text-saffron-400" : "text-rust",
        )}
      >
        {index}
      </span>
      <span
        className={cn(
          "font-mono text-[0.625rem] uppercase tracking-label sm:text-[0.6875rem]",
          tone === "light" ? "text-paper-100/70" : "text-char-500",
        )}
      >
        {label}
      </span>
    </div>
  );
}
