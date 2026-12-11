import type { Metadata } from "next";
import localFont from "next/font/local";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import "./globals.css";

// Katagami Sans is the PT app's typeface, under the SIL Open Font License (app/fonts/katagami/OFL.txt).
const katagami = localFont({
  src: "./fonts/katagami/KatagamiSans.woff2",
  weight: "100 900",
  variable: "--font-katagami",
  display: "swap",
});

const description = "Landing is clinic software that turns home exercise into reviewed care your clinic gets paid for, without adding hours to the PT’s week.";

export const metadata: Metadata = {
  title: "Landing Health",
  description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={katagami.variable}>
      <body className="bg-white font-sans text-navy antialiased">
        <Reveal />
        <AnnouncementBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
