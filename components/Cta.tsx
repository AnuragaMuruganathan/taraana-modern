import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "solid" | "outline" | "invert";

const tones: Record<Tone, string> = {
  solid: "bg-char text-paper-50 hover:bg-rust",
  outline: "border border-char/25 text-char hover:border-char hover:bg-char hover:text-paper-50",
  invert: "bg-paper-50 text-char hover:bg-rust hover:text-paper-50",
};

/**
 * Pill call-to-action with an arrow that slides on hover. Renders a real `<a>`
 * so it is keyboard focusable and works with in-page hash targets.
 */
export default function Cta({
  href,
  children,
  tone = "solid",
  className,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-mono text-[0.7rem] uppercase tracking-label transition-colors duration-500 sm:px-8 sm:py-4 sm:text-[0.75rem]",
        tones[tone],
        className,
      )}
      {...rest}
    >
      {children}
      <span className="relative h-4 w-4 overflow-hidden">
        <ArrowUpRight
          className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4 group-hover:translate-x-4"
          aria-hidden="true"
        />
        <ArrowUpRight
          className="absolute inset-0 h-4 w-4 translate-x-[-1rem] translate-y-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
