"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";

interface TerracottaCtaBannerProps {
  heading?: string;
  subHeading?: string;
  description?: string;
  onNavigate?: (page: string, sec?: string) => void;
}

export default function TerracottaCtaBanner({
  heading = "Ready to simplify your billing?",
  subHeading = "Start in under a minute.",
  description = "Start your free 14-day trial. No credit card required.",
  onNavigate,
}: TerracottaCtaBannerProps) {
  return (
    <section className="sec w">
      <div
        className="relative overflow-hidden rounded-[24px] px-7 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 text-white shadow-[0_20px_50px_rgba(159,62,36,0.22)]"
        style={{
          background: "linear-gradient(135deg, #c95b3c 0%, #b5472a 48%, #96371e 100%)",
        }}
      >
        {/* Subtle warm highlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(255,215,190,0.45), transparent 55%)",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Heading & Copy */}
          <div className="lg:col-span-6">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
              {heading}
              {subHeading && (
                <span className="block text-white/70 font-semibold mt-1">
                  {subHeading}
                </span>
              )}
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-white/85 max-w-[460px]">
              {description}
            </p>
          </div>

          {/* Right: Action Card + Social Proof */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="rounded-[14px] border border-white/25 bg-white/12 backdrop-blur-sm p-1.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <a
                href={appRoute("/register")}
                style={{ color: "#101114" }}
                className="flex-1 rounded-[10px] bg-white hover:bg-neutral-100 font-semibold text-[14px] px-5 py-3 text-center transition-all shadow-sm"
              >
                Get Started Free →
              </a>
              <a
                href="#/BookDemo"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("BookDemo");
                  }
                }}
                className="rounded-[10px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold text-[14px] px-5 py-3 text-center transition-all"
              >
                Book a Demo
              </a>
            </div>

            <p className="mt-3 text-[12.5px] text-white/75">
              Free for 14 days. No credit card needed.
            </p>

            <div className="mt-5 pt-5 border-t border-white/20 flex items-center gap-3">
              <div className="flex -space-x-2">
                <img
                  src="/images/people/team-1.jpg"
                  alt="Zobay user"
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-[#b5472a]"
                />
                <img
                  src="/images/people/team-2.jpg"
                  alt="Zobay user"
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-[#b5472a]"
                />
                <img
                  src="/images/people/team-3.jpg"
                  alt="Zobay user"
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-[#b5472a]"
                />
                <img
                  src="/images/people/team-4.jpg"
                  alt="Zobay user"
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-[#b5472a]"
                />
              </div>
              <span className="text-[13px] font-medium text-white/90">
                <strong className="font-semibold text-white">10,000+</strong> businesses trust Zobay Ledgers
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
