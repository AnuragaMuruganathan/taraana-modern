import { founder } from "@/data/site";
import { media } from "@/data/images";
import Frame from "@/components/Frame";
import Marker from "@/components/Marker";
import { LineReveal, Rise, RiseGroup, RiseItem } from "@/components/Reveal";

/**
 * Founder profile on charcoal.
 *
 * No photograph of Shrita Baskar is available for this concept, so the
 * accompanying image is representative Kathak photography and is captioned as
 * such — it is not presented as a portrait of her.
 */
export default function Founder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="relative bg-char-900 py-20 text-paper-100 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="06" label="Founder & Guru" tone="light" />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Oversized name */}
          <Rise className="lg:col-span-8">
            <h2 id="founder-heading" className="display text-giant text-paper-50">
              <LineReveal lines={["Shrita", "Baskar"]} />
            </h2>
            <p className="mt-6 font-mono text-[0.6875rem] uppercase tracking-label text-saffron-400">
              {founder.role}
            </p>
          </Rise>

          <Rise delay={0.12} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="font-sans text-[1.05rem] leading-[1.65] text-paper-100/80 text-pretty sm:text-[1.15rem]">
              {founder.currentGuru}
            </p>
          </Rise>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-5">
            <figure>
              <Frame
                media={media.kathakContemp02}
                ratio="aspect-[3/4]"
                sizes="(max-width: 1023px) 92vw, 38vw"
              />
              <figcaption className="mt-4 font-mono text-[0.625rem] uppercase leading-relaxed tracking-label text-paper-100/40">
                Representative Kathak photography ·{" "}
                <span className="text-saffron-400">
                  [Add portrait of Shrita Baskar]
                </span>
              </figcaption>
            </figure>
          </Rise>

          <div className="lg:col-span-6 lg:col-start-7">
            <RiseGroup className="space-y-6">
              {founder.bio.map((p, i) => (
                <RiseItem key={i}>
                  <p className="font-sans text-[0.975rem] leading-[1.8] text-paper-100/70 text-pretty sm:text-[1.03rem]">
                    {p}
                  </p>
                </RiseItem>
              ))}
            </RiseGroup>

            <Rise delay={0.15} className="mt-12">
              <div className="border-t border-paper-50/15 pt-8">
                <p className="font-mono text-[0.625rem] uppercase tracking-label text-saffron-400">
                  Co-founder
                </p>
                <p className="display mt-4 text-[1.75rem] leading-none text-paper-50 sm:text-[2.25rem]">
                  Vasantha Baskar
                </p>
                <p className="mt-4 max-w-md font-sans text-[0.9rem] leading-[1.75] text-paper-100/60 text-pretty">
                  Taraana was founded jointly with Shrita&apos;s mother — a shared
                  vision born out of a Skype conversation with the rest of the
                  family.
                </p>
              </div>
            </Rise>
          </div>
        </div>
      </div>
    </section>
  );
}
