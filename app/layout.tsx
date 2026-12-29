import type { Metadata } from "next";
import localFont from "next/font/local";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import "./globals.css";

// Katagami Sans is the PT app's typeface, under the SIL Open Font License (app/fonts/katagami/OFL.txt).
// KatagamiSans-latin.woff2 holds every character the site prints and is preloaded. The browser fetches the full file only
// when a page shows a character outside that range, such as a name typed into a form. The two unicode ranges must stay
// complements, and no other character may be missing from the Latin file. To rebuild it, run in app/fonts/katagami:
//   uvx --from 'fonttools[woff]==4.69.1' pyftsubset KatagamiSans.woff2 --unicodes='<the first unicode-range>' \
//     --layout-features+=tnum --name-IDs='*' --flavor=woff2 --output-file=KatagamiSans-latin.woff2
const katagami = localFont({
  src: "./fonts/katagami/KatagamiSans-latin.woff2",
  weight: "100 900",
  variable: "--font-katagami",
  display: "swap",
  // The fallback face comes from the full file below, so it also stands in for characters outside the Latin file.
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+0300-0304,U+0306-0308,U+030A-030C,U+0327-0328,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+2264-2265" }],
});
const katagamiFull = localFont({
  src: "./fonts/katagami/KatagamiSans.woff2",
  weight: "100 900",
  variable: "--font-katagami-full",
  display: "swap",
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+0000-001F,U+007F-009F,U+0100-0130,U+0132-0151,U+0154-02C5,U+02C7-02D9,U+02DB,U+02DD-02FF,U+0305,U+0309,U+030D-0326,U+0329-1FFF,U+2070-20AB,U+20AD-2121,U+2123-218F,U+2194-2211,U+2213-2214,U+2216-2247,U+2249-2263,U+2266-10FFFF" }],
});

const description = "Landing keeps physical therapists and their patients in touch between visits. PTs build the exercise plan, patients send videos of their exercises, and PTs write back.";

export const metadata: Metadata = {
  title: "Landing Health",
  description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${katagami.variable} ${katagamiFull.variable}`}>
      <body className="bg-white font-sans text-ink antialiased">
        <Reveal />
        <AnnouncementBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
