import Link from "next/link";
import { academy, contact } from "@/data/site";
import Logo from "@/components/Logo";
import { NAV_LINKS } from "@/data/nav";
import { telHref } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="bg-char-900 pb-10 pt-14 text-paper-100 sm:pt-16">
      <div className="shell">
        <div className="grid gap-10 border-t border-paper-50/15 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs font-sans text-[0.875rem] leading-[1.75] text-paper-100/55 text-pretty">
              {academy.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[0.625rem] uppercase tracking-label text-saffron-400">
              Index
            </h2>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-sans text-[0.875rem] text-paper-100/65 transition-colors hover:text-rust"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.625rem] uppercase tracking-label text-saffron-400">
              Contact
            </h2>
            <ul className="mt-5 space-y-2.5">
              {contact.phones.map((p) => (
                <li key={p}>
                  <a
                    href={telHref(p)}
                    className="font-sans text-[0.875rem] text-paper-100/65 transition-colors hover:text-rust"
                  >
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all font-sans text-[0.875rem] text-paper-100/65 transition-colors hover:text-rust"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[0.625rem] uppercase tracking-label text-saffron-400">
              Follow
            </h2>
            <ul className="mt-5 space-y-2.5">
              {[contact.instagram, contact.facebook, contact.youtube].map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-sans text-[0.875rem] text-paper-100/65 transition-colors hover:text-rust"
                  >
                    {s.handle}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-sans text-[0.8rem] leading-relaxed text-paper-100/40">
              Chetpet · Neelankarai
              <br />
              Chennai, Tamil Nadu
            </p>
          </div>
        </div>

        {/* Oversized outro wordmark */}
        <p
          aria-hidden="true"
          className="display mt-14 select-none text-[clamp(2rem,10.5vw,9rem)] leading-none text-paper-50/[0.08]"
        >
          TARAANA
        </p>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-paper-50/12 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.625rem] uppercase tracking-label text-paper-100/40">
            © {new Date().getFullYear()} {academy.name} — owned by Shrita Baskar
          </p>
          <p className="font-mono text-[0.625rem] uppercase tracking-label text-paper-100/40">
            Concept II — Modern Art House
          </p>
        </div>
      </div>
    </footer>
  );
}
