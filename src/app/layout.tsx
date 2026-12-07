import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { JsonLd, localBusinessSchema } from "@/components/JsonLd";
import { site } from "@/lib/site";

const fraunces = localFont({
  src: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2",
  variable: "--font-fraunces",
  weight: "100 900",
  display: "swap",
});

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Maçon à Mazan (84) – Construction & rénovation | La Bâtisphère",
    template: "%s",
  },
  description:
    "La Bâtisphère, entreprise de maçonnerie à Mazan : construction sur mesure, rénovation de bâtiments anciens et aménagement extérieur dans le Ventoux, le Luberon et le Grand Avignon.",
  applicationName: site.name,
  authors: [{ name: site.name }],
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#242424",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-anthracite focus:px-5 focus:py-3 focus:text-white"
        >
          Aller au contenu
        </a>
        <JsonLd data={localBusinessSchema()} />
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
