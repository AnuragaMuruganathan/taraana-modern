import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import { academy, branches, contact } from "@/data/site";
import MotionProvider from "@/components/MotionProvider";

const display = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://taraana-modern.vercel.app";

const description =
  "Taraana Academy of Kathak — a Chennai studio for Kathak, Hindustani vocal, tabla and sitar, and yoga for dance. Founded 2015 by Shrita Baskar. Studios in Chetpet and Neelankarai.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Taraana Academy of Kathak — Kathak, Hindustani Vocal & Yoga in Chennai",
    template: "%s | Taraana Academy of Kathak",
  },
  description,
  keywords: [
    "Kathak classes Chennai",
    "Kathak academy Chennai",
    "Hindustani vocal classes Chennai",
    "yoga for dance Chennai",
    "Indian classical dance Chennai",
    "tabla classes Chennai",
    "sitar classes Chennai",
    "Taraana Academy of Kathak",
  ],
  authors: [{ name: academy.name }],
  creator: academy.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: academy.name,
    title:
      "Taraana Academy of Kathak — Kathak, Hindustani Vocal & Yoga in Chennai",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Taraana Academy of Kathak — Chennai",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "education",
};

export const viewport: Viewport = {
  themeColor: "#141312",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "PerformingArtsTheater",
  additionalType: "https://schema.org/EducationalOrganization",
  name: academy.name,
  description: academy.intro,
  url: SITE_URL,
  foundingDate: String(academy.foundedYear),
  founder: { "@type": "Person", name: "Shrita Baskar" },
  email: contact.email,
  telephone: contact.phones,
  areaServed: "Chennai, Tamil Nadu, India",
  sameAs: [contact.instagram.url, contact.facebook.url, contact.youtube.url],
  location: branches.map((b) => ({
    "@type": "Place",
    name: `${academy.shortName} — ${b.name}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.addressLines.join(" "),
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only bg-char px-5 py-3 font-mono text-xs uppercase tracking-label text-paper-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <script
          type="application/ld+json"
          // Static, developer-authored JSON-LD — no user input is interpolated.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
