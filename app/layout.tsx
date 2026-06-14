import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amberia | Luxury Perfumes From Every Brand",
  description:
    "Amberia curates luxury fragrances from the world's most prestigious houses — Chanel, Dior, Valentino, and beyond. Discover designer and niche perfumes in one destination.",
  keywords: [
    "Amberia",
    "luxury perfume",
    "designer fragrance",
    "Chanel perfume",
    "Dior fragrance",
    "multi-brand perfume store",
  ],
  openGraph: {
    title: "Amberia | Luxury Perfumes From Every Brand",
    description: "Luxury is not worn. It is remembered.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amberia | Luxury Perfumes From Every Brand",
    description: "Luxury is not worn. It is remembered.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans bg-bg-primary text-text-primary">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
