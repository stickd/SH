import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { company } from "@/content/company";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haustechnik-rhein-ahr.de",
  ),
  title: {
    default: "Haustechnik Rhein-Ahr | Heizung & Sanitär Meisterbetrieb Remagen",
    template: "%s | Haustechnik Rhein-Ahr",
  },
  description:
    "Meisterbetrieb für Heizung, Sanitär und Klima in Remagen. Badsanierung aus einer Hand, Wärmepumpen mit Förderung und herstellerunabhängige Wartung.",
  openGraph: { type: "website", locale: "de_DE", siteName: company.name },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body className={manrope.variable}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
