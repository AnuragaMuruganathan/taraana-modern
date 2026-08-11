import { ArrowUpRight } from "lucide-react";
import { branches } from "@/data/site";
import { media } from "@/data/images";
import Frame from "@/components/Frame";
import Marker from "@/components/Marker";
import { LineReveal, Rise, RiseGroup, RiseItem } from "@/components/Reveal";
import { mapsUrl } from "@/lib/utils";

const BRANCH_MEDIA = [media.kathakGroup01, media.yogaClass01];

/** The two Chennai studios, led by oversized index numerals. */
export default function Locations() {
  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="relative bg-paper-200/70 py-20 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="12" label="Chennai locations" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-8">
            <h2 id="locations-heading" className="display text-giant text-char">
              <LineReveal lines={["Two floors", "in the city."]} />
            </h2>
          </Rise>

          <Rise delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="prose-body text-pretty">
              Classes run at Chetpet in the centre of the city and at Neelankarai
              on the ECR.
            </p>
          </Rise>
        </div>

        <RiseGroup
          as="ul"
          className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-2 lg:gap-14"
        >
          {branches.map((b, i) => (
            // `min-w-0`: grid items default to `min-width: auto`, so without it
            // the widest unbreakable content in a card widens the whole track
            // and pushes the page sideways at 375px.
            <RiseItem as="li" key={b.id} className="group min-w-0">
              <article>
                <div className="flex items-start gap-5 border-t border-char/20 pt-6">
                  <span
                    aria-hidden="true"
                    className="display shrink-0 text-[3rem] leading-none text-paper-300 transition-colors duration-500 group-hover:text-rust sm:text-[4rem]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[0.625rem] uppercase tracking-label text-rust">
                      {b.area}
                    </p>
                    <h3 className="display mt-2 break-words text-[1.15rem] leading-tight text-char sm:text-[1.3rem] xl:text-[1.6rem]">
                      {b.name}
                    </h3>
                    <p className="mt-2 font-mono text-[0.625rem] uppercase tracking-label text-char-400">
                      {b.venue}
                    </p>
                  </div>
                </div>

                <Frame
                  media={BRANCH_MEDIA[i]}
                  ratio="aspect-[16/10]"
                  sizes="(max-width: 1023px) 92vw, 44vw"
                  className="mt-7"
                  imgClassName="transition-transform duration-[1.3s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />

                <address className="mt-6 font-sans text-[0.9rem] not-italic leading-[1.85] text-char-500">
                  {b.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>

                <a
                  href={mapsUrl(b.mapQuery)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-mono text-[0.625rem] uppercase tracking-label text-char transition-colors hover:text-rust"
                >
                  Open in Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            </RiseItem>
          ))}
        </RiseGroup>
      </div>
    </section>
  );
}
