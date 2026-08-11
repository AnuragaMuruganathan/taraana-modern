import type { Media } from "@/data/images";
import Frame from "./Frame";
import Marker from "./Marker";
import Cta from "./Cta";
import { LineReveal, Rise, RiseGroup, RiseItem } from "./Reveal";
import { cn } from "@/lib/utils";

export type FeaturePanelProps = {
  id: string;
  index: string;
  marker: string;
  /** Display heading, one array entry per rendered line. */
  headingLines: React.ReactNode[];
  lead: string;
  points: { label: string; body: string }[];
  /** Tall image that sits alongside the sticky text column. */
  primary: Media;
  /** Two supporting images stacked beneath the primary. */
  secondary: [Media, Media];
  /** `right` puts the imagery on the right; `left` mirrors the panel. */
  imageSide?: "left" | "right";
  tone?: "paper" | "char";
  ctaHref?: string;
  ctaLabel?: string;
};

/**
 * A discipline feature: a sticky text column beside a taller scrolling image
 * column. Alternating `imageSide` between panels is what gives this concept its
 * zig-zag editorial rhythm — quite different from the Heritage concept's
 * uniform centred sections.
 */
export default function FeaturePanel({
  id,
  index,
  marker,
  headingLines,
  lead,
  points,
  primary,
  secondary,
  imageSide = "right",
  tone = "paper",
  ctaHref = "#contact",
  ctaLabel = "Enquire about this course",
}: FeaturePanelProps) {
  const dark = tone === "char";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "relative py-20 sm:py-28 lg:py-36",
        dark ? "bg-char-900 text-paper-100" : "bg-paper-100 text-char",
      )}
    >
      <div className="shell">
        <Marker index={index} label={marker} tone={dark ? "light" : "dark"} />

        {/*
          Explicit column placement (rather than DOM reordering) mirrors the
          panel: the text keeps its natural reading order in the markup, so
          screen readers and keyboard tab order are unaffected by which side
          the photography sits on.
        */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* ---- Text column (sticky on large screens) ---- */}
          <div
            className={cn(
              "lg:col-span-6 lg:row-start-1",
              imageSide === "right" ? "lg:col-start-1" : "lg:col-start-7",
            )}
          >
            <div className="lg:sticky lg:top-28">
              <h2
                id={`${id}-heading`}
                className={cn(
                  "display text-huge",
                  dark ? "text-paper-50" : "text-char",
                )}
              >
                <LineReveal lines={headingLines} />
              </h2>

              <Rise delay={0.1}>
                <p
                  className={cn(
                    "prose-body mt-7 text-pretty",
                    dark && "text-paper-100/70",
                  )}
                >
                  {lead}
                </p>
              </Rise>

              <RiseGroup as="ul" className="mt-9 space-y-5">
                {points.map((p) => (
                  <RiseItem
                    as="li"
                    key={p.label}
                    className={cn(
                      "border-t pt-4",
                      dark ? "border-paper-50/15" : "border-char/12",
                    )}
                  >
                    <p
                      className={cn(
                        "font-mono text-[0.625rem] uppercase tracking-label",
                        dark ? "text-saffron-400" : "text-rust",
                      )}
                    >
                      {p.label}
                    </p>
                    <p
                      className={cn(
                        "mt-2 font-sans text-[0.9rem] leading-[1.7] text-pretty",
                        dark ? "text-paper-100/70" : "text-char-500",
                      )}
                    >
                      {p.body}
                    </p>
                  </RiseItem>
                ))}
              </RiseGroup>

              <Rise delay={0.15} className="mt-9">
                <Cta href={ctaHref} tone={dark ? "invert" : "solid"}>
                  {ctaLabel}
                </Cta>
              </Rise>
            </div>
          </div>

          {/* ---- Image column ---- */}
          <div
            className={cn(
              "lg:col-span-6 lg:row-start-1",
              imageSide === "right" ? "lg:col-start-7" : "lg:col-start-1",
            )}
          >
            <Frame
              media={primary}
              ratio="aspect-[4/5]"
              sizes="(max-width: 1023px) 92vw, 46vw"
            />
            <div className="mt-4 grid grid-cols-2 gap-4 sm:mt-5 sm:gap-5">
              <Frame
                media={secondary[0]}
                ratio="aspect-[3/4]"
                sizes="(max-width: 1023px) 45vw, 22vw"
              />
              <Frame
                media={secondary[1]}
                ratio="aspect-[3/4]"
                sizes="(max-width: 1023px) 45vw, 22vw"
                className="mt-8 sm:mt-12"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
