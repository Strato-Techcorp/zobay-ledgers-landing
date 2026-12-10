import type { Metadata, Viewport } from "next";
import { Inter as InterFont, Geist, Bai_Jamjuree } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const inter = InterFont({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const wordmarkFont = Bai_Jamjuree({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-wordmark",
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
    <html lang="en" className={cn(inter.variable, geist.variable, wordmarkFont.variable)}>
      <body>{children}</body>
    </html>
  );
}
