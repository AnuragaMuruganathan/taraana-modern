import { events } from "@/data/site";
import Marker from "@/components/Marker";
import Cta from "@/components/Cta";
import { LineReveal, Rise, RiseGroup, RiseItem } from "@/components/Reveal";

/**
 * Events as minimal list rows — no cards, no photography.
 *
 * The academy has not published any current events, so these are honest
 * placeholder rows rather than invented programming.
 */
export default function Events() {
  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative bg-paper-100 py-20 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="09" label="Events & workshops" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-8">
            <h2 id="events-heading" className="display text-giant text-char">
              <LineReveal lines={["What's", "coming up."]} />
            </h2>
          </Rise>

          <Rise delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="prose-body text-pretty">
              Through regular classes, workshops, and events we make training in
              Kathak available to all keen learners in the city.
            </p>
          </Rise>
        </div>

        <RiseGroup as="ul" className="mt-14 border-t border-char/20 lg:mt-20">
          {events.map((e, i) => (
            <RiseItem
              as="li"
              key={i}
              className="group grid gap-2 border-b border-char/15 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-9"
            >
              <span className="font-mono text-[0.625rem] tracking-label text-rust sm:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="display text-[1.5rem] leading-none text-char sm:col-span-4 sm:text-[2rem]">
                {e.title}
              </h3>

              <p className="font-mono text-[0.625rem] uppercase tracking-label text-char-400 sm:col-span-3">
                {e.meta}
              </p>

              <p className="font-sans text-[0.9rem] leading-relaxed text-char-500 sm:col-span-4">
                {e.body}
              </p>
            </RiseItem>
          ))}
        </RiseGroup>

        <Rise delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center gap-6">
            <Cta href="#contact" tone="outline">
              Ask about upcoming workshops
            </Cta>
            <p className="font-mono text-[0.625rem] uppercase tracking-label text-char-400">
              Awaiting academy content
            </p>
          </div>
        </Rise>
      </div>
    </section>
  );
}
