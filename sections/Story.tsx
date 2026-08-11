import { academy, eligibility, history } from "@/data/site";
import { media } from "@/data/images";
import Frame from "@/components/Frame";
import Marker from "@/components/Marker";
import { LineReveal, Rise, RiseGroup, RiseItem } from "@/components/Reveal";

const FACTS = [
  { k: "Founded", v: String(academy.foundedYear) },
  { k: "Ages", v: eligibility.ageRange },
  { k: "Studios", v: "Two" },
  { k: "City", v: "Chennai" },
];

/**
 * Academy story — an asymmetric editorial grid with an oversized pull quote,
 * rather than the Heritage concept's symmetrical narrative + image stack.
 */
export default function Story() {
  return (
    <section
      id="about"
      aria-labelledby="story-heading"
      className="relative bg-paper-200/70 py-20 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="05" label="The academy" />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-8">
            <h2 id="story-heading" className="display text-giant text-char">
              <LineReveal lines={["A vision", "born in", "2015."]} />
            </h2>
          </Rise>
        </div>

        {/* Offset image + narrative */}
        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-5">
            <Frame
              media={media.kathakGroup03}
              ratio="aspect-[3/4]"
              sizes="(max-width: 1023px) 92vw, 38vw"
            />
          </Rise>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <RiseGroup className="space-y-6">
              {history.map((p, i) => (
                <RiseItem key={i}>
                  <p className="prose-body text-pretty">{p}</p>
                </RiseItem>
              ))}
            </RiseGroup>

          </div>
        </div>

        {/*
          The fact row sits full-width rather than inside the narrative column:
          uppercase Syne is wide enough that values like "5 years and above"
          overflow a quarter of a six-column well.
        */}
        <RiseGroup
          as="ul"
          className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-char/15 pt-8 lg:grid-cols-4"
        >
          {FACTS.map((f) => (
            // `min-w-0`: grid tracks default to `min-width: auto`, so a value
            // wider than its column would widen the whole grid instead.
            <RiseItem as="li" key={f.k} className="min-w-0">
              <p className="font-mono text-[0.625rem] uppercase tracking-label text-char-400">
                {f.k}
              </p>
              {/*
                Sentence case, not the uppercase `display` class: at 320px a
                two-column track is ~124px and uppercase Syne needs ~170px for
                "Chennai" alone.
              */}
              <p className="mt-3 font-display text-[1.15rem] font-extrabold leading-tight tracking-[-0.02em] text-char sm:text-[1.4rem] lg:text-[1.6rem]">
                {f.v}
              </p>
            </RiseItem>
          ))}
        </RiseGroup>

        {/* Oversized pull quote — the academy's own creed. */}
        <Rise className="mt-20 lg:mt-28">
          <figure className="border-t border-char/15 pt-10 lg:pt-14">
            <blockquote>
              <p className="display text-huge text-char">
                A strong dancer is created in the{" "}
                <span className="text-rust">studio</span> and a star performer is
                born <span className="text-rust">onstage</span>.
              </p>
            </blockquote>
            <figcaption className="mt-8 font-mono text-[0.625rem] uppercase tracking-label text-char-400">
              {academy.name}
            </figcaption>
          </figure>
        </Rise>

        {/* Eligibility strip */}
        <Rise delay={0.1} className="mt-14">
          <div className="grid gap-6 border-t border-char/15 pt-8 sm:grid-cols-[10rem_1fr] sm:gap-10">
            <p className="font-mono text-[0.625rem] uppercase tracking-label text-rust">
              {eligibility.headline}
            </p>
            <p className="prose-body max-w-2xl text-pretty">{eligibility.body}</p>
          </div>
        </Rise>
      </div>
    </section>
  );
}
