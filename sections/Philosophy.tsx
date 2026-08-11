import { benefits, examinations, journey } from "@/data/site";
import Marker from "@/components/Marker";
import { LineReveal, Rise, RiseGroup, RiseItem } from "@/components/Reveal";

/**
 * Learning philosophy: the training arc as a numbered horizontal band, with
 * the ISTD examination facts folded in as a specification block beneath.
 */
export default function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative bg-paper-200/70 py-20 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="08" label="How training works" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-8">
            <h2 id="philosophy-heading" className="display text-giant text-char">
              <LineReveal lines={["Studio first.", "Stage after."]} />
            </h2>
          </Rise>

          <Rise delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="prose-body text-pretty">
              Taraana strives to develop a systematic dance training programme.
              This is the shape it takes.
            </p>
          </Rise>
        </div>

        {/* Training arc */}
        {/*
          Three columns until 2xl: at five columns each well is ~215px, which
          uppercase Syne cannot fit "Examinations" into without spilling into
          the neighbouring stage.
        */}
        <RiseGroup
          as="ol"
          className="mt-14 grid gap-x-8 gap-y-10 border-t border-char/15 pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 2xl:grid-cols-5 2xl:gap-x-6"
        >
          {journey.map((stage) => (
            <RiseItem as="li" key={stage.index} className="group">
              <p className="display text-[2.75rem] leading-none text-paper-300 transition-colors duration-500 group-hover:text-rust sm:text-[3.25rem]">
                {stage.index}
              </p>
              <h3 className="mt-5 display text-[1.05rem] leading-tight text-char sm:text-[1.2rem]">
                {stage.title}
              </h3>
              <p className="mt-3 font-sans text-[0.85rem] leading-[1.75] text-char-500 text-pretty">
                {stage.body}
              </p>
            </RiseItem>
          ))}
        </RiseGroup>

        {/* Outcomes + examinations, side by side */}
        <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Rise>
              <p className="font-mono text-[0.625rem] uppercase tracking-label text-rust">
                Dance, music and yoga can be used to
              </p>
            </Rise>
            <RiseGroup as="ul" className="mt-7 space-y-0">
              {benefits.map((b) => (
                <RiseItem
                  as="li"
                  key={b}
                  className="border-b border-char/12 py-3.5 font-sans text-[0.9rem] leading-relaxed text-char-600"
                >
                  {b}
                </RiseItem>
              ))}
            </RiseGroup>
          </div>

          <div id="examinations" className="lg:col-span-6 lg:col-start-7">
            <Rise>
              <p className="font-mono text-[0.625rem] uppercase tracking-label text-rust">
                Examinations
              </p>
              <p className="prose-body mt-6 text-pretty">{examinations.intro}</p>
            </Rise>

            <RiseGroup as="ul" className="mt-9 border-t border-char/15">
              {examinations.facts.map((f) => (
                <RiseItem
                  as="li"
                  key={f.label}
                  className="grid gap-1.5 border-b border-char/12 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6"
                >
                  <span className="font-mono text-[0.625rem] uppercase tracking-label text-char-400 sm:pt-1">
                    {f.label}
                  </span>
                  <span className="font-sans text-[0.9rem] leading-relaxed text-char-600 text-pretty">
                    {f.value}
                  </span>
                </RiseItem>
              ))}
            </RiseGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
