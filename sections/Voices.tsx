import { testimonials } from "@/data/site";
import Marker from "@/components/Marker";
import { LineReveal, Rise, RiseGroup, RiseItem } from "@/components/Reveal";

/**
 * Student experiences.
 *
 * The academy publishes no testimonials, so every card is an explicit
 * placeholder rather than an invented quote.
 */
export default function Voices() {
  return (
    <section
      aria-labelledby="voices-heading"
      className="relative bg-paper-100 py-20 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="11" label="Student experiences" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-8">
            <h2 id="voices-heading" className="display text-giant text-char">
              <LineReveal lines={["Six to", "sixty."]} />
            </h2>
          </Rise>

          <Rise delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="prose-body text-pretty">
              Students of differing backgrounds, ages six to sixty, train at
              Taraana.
            </p>
          </Rise>
        </div>

        <RiseGroup
          as="ul"
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8"
        >
          {testimonials.map((t, i) => (
            <RiseItem as="li" key={i} className="h-full">
              <figure className="flex h-full flex-col border border-dashed border-char/25 p-7 transition-colors duration-500 hover:border-rust sm:p-8">
                <span
                  aria-hidden="true"
                  className="display text-[2.5rem] leading-none text-paper-300"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Quotes stay in sentence case: uppercase Syne is too wide
                    for running prose in a three-column card. */}
                <blockquote className="mt-6 flex-1">
                  <p className="font-display text-[1.15rem] font-semibold leading-snug text-char sm:text-[1.3rem]">
                    {t.quote}
                  </p>
                </blockquote>

                <figcaption className="mt-8 border-t border-char/15 pt-5">
                  <p className="font-sans text-[0.95rem] text-char-600">
                    {t.name}
                  </p>
                  <p className="mt-1.5 font-mono text-[0.625rem] uppercase tracking-label text-char-400">
                    {t.meta}
                  </p>
                </figcaption>
              </figure>
            </RiseItem>
          ))}
        </RiseGroup>
      </div>
    </section>
  );
}
