import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { activeSocials, siteConfig } from "@/data";

/* Self-hosted at build time by next/font: no render-blocking request to
   Google Fonts and no layout shift while fonts load. */
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fraunces",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const TITLE = "Keith Tugume — Software Engineer · Mobile, Bitcoin & AI · Kampala, Uganda";
const DESCRIPTION =
  "Keith Tugume is co-founder and CEO of Nakai Technologies and a software engineering student at Makerere University with a deep interest in IoT and C++. Lead of GDG on Campus Makerere and co-organizer of BitDevs Kampala. He builds Android and Flutter apps, Bitcoin tools, and AI that speaks Luganda and Swahili.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: TITLE,
    template: "%s · Keith Tugume",
  },
  description: DESCRIPTION,
  keywords: [
    "Keith Tugume",
    "Tugume Keith",
    "Nakai Technologies",
    "keithunt-35",
    "Software Engineer Uganda",
    "Makerere University software engineering",
    "IoT developer Uganda",
    "C++ embedded developer",
    "Android developer Kampala",
    "Flutter developer Uganda",
    "Bitcoin developer Africa",
    "Btrust Builders",
    "GDG on Campus Makerere University lead",
    "BitDevs Kampala",
    "Luganda AI",
  ],
  authors: [{ name: "Keith Tugume", url: siteConfig.github }],
  creator: "Keith Tugume",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Keith Tugume",
    locale: "en_US",
    url: "/",
    title: TITLE,
    description:
      "Mobile apps, Bitcoin tools, and AI for East African languages. BSc Software Engineering student at Makerere University, Kampala.",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@keithunt_35",
    title: "Keith Tugume — Software Engineer · Mobile, Bitcoin & AI",
    description:
      "Building the tech Africa deserves. Android · Flutter · Bitcoin · AI. Kampala, Uganda 🇺🇬",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#12110f",
};

/* Structured data so search engines can show a rich result for Keith. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Keith Tugume",
  alternateName: "Tugume Keith",
  url: siteConfig.url,
  image: `${siteConfig.url}/keith.jpg`,
  jobTitle: "Co-founder & CEO",
  worksFor: { "@type": "Organization", name: "Nakai Technologies" },
  address: { "@type": "PostalAddress", addressLocality: "Kampala", addressCountry: "UG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Makerere University" },
  memberOf: [
    { "@type": "Organization", name: "GDG on Campus Makerere University" },
    { "@type": "Organization", name: "BitDevs Kampala" },
    { "@type": "Organization", name: "Makerere Legal Tech Club" },
  ],
  knowsAbout: ["IoT", "Embedded systems", "C++", "Rust", "Android", "Flutter", "Firebase", "Bitcoin", "Generative AI", "Full-stack web"],
  sameAs: activeSocials.filter((s) => s.key !== "email").map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${fraunces.variable} ${plexMono.variable} ${inter.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]
                     focus:bg-paper focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
