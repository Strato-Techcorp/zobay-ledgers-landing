"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { appRoute } from "@/lib/appUrl";

export default function HomeHeroBento() {
  return (
    <section
      aria-label="Zobay Ledgers overview"
      className="relative overflow-hidden bg-[#FBFBFD]"
    >
      {/* GPU-composited liquid-silk aurora ribbons in Zobay navy-teal theme */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="zobay-aurora-layer-a absolute -inset-[15%] opacity-90" />
        <div className="zobay-aurora-layer-b absolute -inset-[15%] opacity-90" />
        <div className="zobay-aurora-fade absolute inset-0" />
      </div>

      <div className="container-x relative z-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-[45%_55%] lg:gap-0">
        <div className="self-center pt-8 text-center lg:py-8 lg:text-left">
          <h1 className="zobay-hero-heading text-[clamp(26px,7.5vw,38px)] font-bold leading-[1.08] tracking-[-0.035em] text-[#0B0B0F] sm:text-[52px] lg:text-[clamp(44px,4.8vw,66px)]">
            <span className="block sm:whitespace-nowrap">Every invoice,</span>
            <span className="block sm:whitespace-nowrap">tax split, and rupee</span>
            <span className="block sm:whitespace-nowrap">accounted for.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[500px] text-base leading-[1.6] text-[#5F6673] sm:text-lg lg:mx-0">
            One workspace for GST invoicing, e-way bills, inventory, and party ledgers—engineered so your team can bill in seconds and stay audit-ready every day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href={appRoute("/register")} className="pressure-hero-btn-primary gap-2 group">
              Get Started
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#features" className="pressure-hero-btn-secondary">
              Download the App
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[720px] select-none items-end justify-center pt-4 lg:left-6 xl:left-16 2xl:left-24 lg:pt-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/heroSection.svg?v=8"
            alt="Zobay Ledgers mobile app"
            width={1089}
            height={1120}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-auto w-full max-w-[640px]"
          />
        </div>
      </div>
    </section>
  );
}
