import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter as InterFont, Geist, Outfit, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const instrumentSerifInstrument = Instrument_Serif({subsets:['latin'],weight:['400'],variable:'--font-instrument'});

const outfitOutfit = Outfit({subsets:['latin'],variable:'--font-outfit'});

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const ember = localFont({
  src: [
    { path: "./fonts/ember-light.ttf", weight: "300" },
    { path: "./fonts/ember-regular.ttf", weight: "400" },
    { path: "./fonts/ember-medium.ttf", weight: "500" },
    { path: "./fonts/ember-bold.ttf", weight: "700" },
  ],
  variable: "--font-ember",
  display: "swap",
  preload: false,
});

const emberDisplay = localFont({
  src: [
    { path: "./fonts/ember-display-light.ttf", weight: "300" },
    { path: "./fonts/ember-display-regular.ttf", weight: "400" },
    { path: "./fonts/ember-display-medium.ttf", weight: "500" },
    { path: "./fonts/ember-display-bold.ttf", weight: "700" },
  ],
  variable: "--font-ember-display",
  display: "swap",
  preload: false,
});

const inter = InterFont({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Zobay Ledgers — Modern Billing, GST & Accounting for Indian Businesses",
  description:
    "Create invoices in seconds, not hours. Billing, GST, e-way bills, e-invoicing, inventory, and accounting with Zobay Ledgers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(ember.variable, emberDisplay.variable, inter.variable, geist.variable, outfitOutfit.variable, instrumentSerifInstrument.variable)}>
      <body>{children}</body>
    </html>
  );
}
