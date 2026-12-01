"use client";

import { FooterWordmark } from "@/components/prestigeui/footer-wordmark";

export default function LandingFooter() {
  return (
    <FooterWordmark
      className="dark bg-[#0d0e12] text-[#f4f5f7] border-[#1e222a] [--background:#0d0e12] [--foreground:#f4f5f7] [--border:#1e222a]"
      brand="Zobay Ledgers"
      tagline="Billing, GST and accounts for your business."
      logo={
        <span className="inline-grid size-7 place-items-center rounded-[7px] bg-white text-[13px] font-bold text-[#0d0e12]">
          Z
        </span>
      }
      city="Bengaluru"
      timeZone="Asia/Kolkata"
    />
  );
}
