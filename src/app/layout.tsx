import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito_Sans, Caveat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const nunito = Nunito_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Madymar Photography | Servizi Fotografici Varese",
  description:
    "Fotografa specializzata in ritratti di gravidanza, newborn, bambini, famiglia, body projection e boudoir a Varese",
  keywords: [
    "fotografo varese",
    "newborn varese",
    "maternity varese",
    "fotografia bambini",
    "boudoir varese",
    "body projection",
    "fine art fotografia",
    "smash cake varese",
  ],
  openGraph: {
    title: "Madymar Photography | Servizi Fotografici Varese",
    description:
      "Fotografa specializzata in ritratti di gravidanza, newborn, bambini, famiglia, body projection e boudoir a Varese",
    type: "website",
    locale: "it_IT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${cormorant.variable} ${nunito.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" style={{ fontFamily: "var(--font-body)" }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
