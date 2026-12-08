import type { Metadata } from "next";
import localFont from "next/font/local";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import CtaSheet from "@/components/ui/CtaSheet";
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

const description = "Clinic software and connected recovery devices that keep patient progress, home exercise, and your daily operations in one place.";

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
        <CtaSheet />
        <Footer />
      </body>
    </html>
  );
}
