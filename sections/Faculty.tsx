import { faculty } from "@/data/site";
import Marker from "@/components/Marker";
import Rail from "@/components/Rail";
import { LineReveal, Rise } from "@/components/Reveal";

/**
 * Faculty as a horizontal rail of numbered cards.
 *
 * The academy publishes biographies but no faculty photographs, so each card
 * leads with an oversized index number and initials instead of a stock
 * portrait.
 */
export default function Faculty() {
  return (
    <section
      id="faculty"
      aria-labelledby="faculty-heading"
      className="relative bg-paper-100 py-20 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="07" label="Faculty" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-8">
            <h2 id="faculty-heading" className="display text-giant text-char">
              <LineReveal lines={["Everyone", "here trained", "here."]} />
            </h2>
          </Rise>

          <Rise delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="prose-body text-pretty">
              Each teacher at Taraana studied under Shrita Baskar first. Between
              them they have attended workshops with Pt. Birju Maharaj, Smt.
              Saswati Sen, Smt. Aditi Mangaldas, Smt. Nayantara Parpia and other
              senior gurus.
            </p>
          </Rise>
        </div>
      </div>

      {/* Rail bleeds past the shell on the right for an editorial cut-off. */}
      <div className="mt-14 pl-5 sm:pl-8 lg:mt-20 lg:pl-14">
        <Rail label="Faculty members" className="max-w-none">
          {faculty.map((m, i) => (
            <article
              key={m.name}
              className="group flex w-[17rem] shrink-0 snap-start flex-col border-t border-char/20 pt-5 sm:w-[20rem] lg:w-[24rem]"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[0.625rem] tracking-label text-rust">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-[3.5rem] leading-none text-paper-300 transition-colors duration-500 group-hover:text-rust sm:text-[4.5rem]">
                  {m.initials}
                </span>
              </div>

              {/* `break-words` is a safety net for the longest surname on the
                  roster, which is wider than the card at any readable size. */}
              <h3 className="mt-6 display break-words text-[1.05rem] leading-tight text-char sm:text-[1.15rem]">
                {m.name}
              </h3>

              <p className="mt-2 font-mono text-[0.625rem] uppercase tracking-label text-char-400">
                {m.role} · {m.since}
              </p>

              <p className="mt-5 font-sans text-[0.85rem] leading-[1.75] text-char-500 text-pretty">
                {m.bio}
              </p>
            </article>
          ))}
        </Rail>
      </div>

      <div className="shell">
        <p className="mt-4 font-mono text-[0.625rem] uppercase tracking-label text-char-400">
          <span className="text-rust">[Add faculty portraits]</span> — awaiting
          academy photography
        </p>
      </div>
    </section>
  );
}
