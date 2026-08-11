/**
 * Navigation for the Modern Art House concept.
 *
 * This concept splits the single "Courses" section of the reference site into
 * three discipline panels (#kathak, #music, #yoga) reached via #practice, so it
 * carries its own link list rather than the shared `navLinks` in `site.ts`,
 * which targets the Heritage concept's information architecture.
 *
 * Kept in a plain module — not in `Nav.tsx` — because a `"use client"` module's
 * non-component exports do not survive the client boundary when imported by a
 * server component such as the footer.
 */

export type NavLink = { label: string; href: string };

/** Condensed links shown inline in the header. */
export const NAV_LINKS: NavLink[] = [
  { label: "Practice", href: "#practice" },
  { label: "Story", href: "#about" },
  { label: "Founder", href: "#founder" },
  { label: "Faculty", href: "#faculty" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

/** Full index shown in the fullscreen overlay menu. */
export const MENU_LINKS: NavLink[] = [
  { label: "The Practice", href: "#practice" },
  { label: "Kathak", href: "#kathak" },
  { label: "Hindustani Music", href: "#music" },
  { label: "Yoga", href: "#yoga" },
  { label: "Story", href: "#about" },
  { label: "Founder", href: "#founder" },
  { label: "Faculty", href: "#faculty" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];
