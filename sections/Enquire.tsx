"use client";

import { useState } from "react";
import { contact, courses } from "@/data/site";
import Marker from "@/components/Marker";
import { LineReveal, Rise } from "@/components/Reveal";
import { cn, telHref } from "@/lib/utils";

const field =
  "w-full border-b bg-transparent px-0 py-3.5 font-sans text-[0.95rem] transition-colors focus:outline-none focus-visible:outline-none";

const fieldTone =
  "border-paper-50/25 text-paper-50 placeholder:text-paper-100/35 focus:border-saffron-400";

const labelTone =
  "block font-mono text-[0.625rem] uppercase tracking-label text-paper-100/50";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * Full-bleed enquiry CTA on charcoal with oversized type.
 *
 * The academy has no form backend, so rather than silently dropping enquiries
 * the form validates client-side and then hands off to the visitor's mail
 * client, pre-addressed and pre-filled. Swap this handler for a POST to a real
 * endpoint when one exists.
 */
export default function Enquire() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const course = String(data.get("course") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!email) next.email = "We need an email address to reply to.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "That email address doesn't look right.";
    if (!message) next.message = "Please add a short message.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      form
        .querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)
        ?.focus();
      return;
    }

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      course ? `Interested in: ${course}` : null,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Class enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-char-900 py-20 text-paper-100 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Marker index="13" label="Enquire" tone="light" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-14">
          <Rise className="lg:col-span-8">
            <h2 id="contact-heading" className="display text-giant text-paper-50">
              <LineReveal lines={["Come and", "see the", "studio."]} />
            </h2>
          </Rise>

          <Rise delay={0.12} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="font-sans text-[0.975rem] leading-[1.75] text-paper-100/65 text-pretty">
              Tell us a little about yourself and which discipline you&apos;d
              like to begin with. We will come back to you with class timings at
              the studio nearest you.
            </p>
          </Rise>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* ---------------- Form ---------------- */}
          <Rise className="lg:col-span-7">
            <form onSubmit={onSubmit} noValidate className="space-y-9">
              <div className="grid gap-9 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelTone}>
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Full name"
                    className={cn(field, fieldTone, errors.name && "border-rust-400")}
                  />
                  {errors.name ? (
                    <p
                      id="name-error"
                      role="alert"
                      className="mt-2 font-mono text-[0.65rem] text-saffron-400"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className={labelTone}>
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="you@example.com"
                    className={cn(field, fieldTone, errors.email && "border-rust-400")}
                  />
                  {errors.email ? (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-2 font-mono text-[0.65rem] text-saffron-400"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="phone" className={labelTone}>
                    Phone (optional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91"
                    className={cn(field, fieldTone)}
                  />
                </div>

                <div>
                  <label htmlFor="course" className={labelTone}>
                    Interested in
                  </label>
                  <select
                    id="course"
                    name="course"
                    defaultValue={courses[0].title}
                    className={cn(
                      field,
                      fieldTone,
                      "[&>option]:bg-char-800 [&>option]:text-paper-50",
                    )}
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelTone}>
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="Your experience with Kathak, preferred studio, and timings that suit you."
                  className={cn(field, fieldTone, "resize-y", errors.message && "border-rust-400")}
                />
                {errors.message ? (
                  <p
                    id="message-error"
                    role="alert"
                    className="mt-2 font-mono text-[0.65rem] text-saffron-400"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 rounded-full bg-paper-50 px-8 py-4 font-mono text-[0.7rem] uppercase tracking-label text-char transition-colors duration-500 hover:bg-rust hover:text-paper-50 sm:text-[0.75rem]"
                >
                  Send enquiry
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className="font-sans text-[0.82rem] text-paper-100/60"
                >
                  {sent
                    ? "Your mail client should now be open with the enquiry ready to send."
                    : ""}
                </p>
              </div>

              <p className="font-mono text-[0.625rem] uppercase leading-relaxed tracking-label text-paper-100/35">
                Submitting opens your email client, pre-filled and addressed to
                the academy
              </p>
            </form>
          </Rise>

          {/* ---------------- Direct ---------------- */}
          <Rise delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="font-mono text-[0.625rem] uppercase tracking-label text-saffron-400">
              Or reach us directly
            </p>

            <ul className="mt-7 space-y-4 border-t border-paper-50/15 pt-7">
              {contact.phones.map((p) => (
                <li key={p}>
                  <a
                    href={telHref(p)}
                    className="display text-[1.35rem] leading-none text-paper-50 transition-colors hover:text-rust sm:text-[1.6rem]"
                  >
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all font-sans text-[1rem] text-paper-100/80 transition-colors hover:text-rust"
                >
                  {contact.email}
                </a>
              </li>
            </ul>

            <ul className="mt-10 space-y-2.5 border-t border-paper-50/15 pt-7">
              {[contact.instagram, contact.facebook, contact.youtube].map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-mono text-[0.6875rem] uppercase tracking-label text-paper-100/55 transition-colors hover:text-saffron-400"
                  >
                    {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </div>
    </section>
  );
}
