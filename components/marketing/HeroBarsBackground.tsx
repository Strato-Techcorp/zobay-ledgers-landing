"use client";

import React from "react";

const LEFT_BARS = ["68%", "56%", "44%", "33%", "23%", "15%"];
const RIGHT_BARS = ["15%", "23%", "33%", "44%", "56%", "68%"];

export function HeroBarsBackground() {
  return (
    <div
      aria-hidden="true"
      className="hero-bars-bg pointer-events-none absolute inset-0 z-0 overflow-hidden bg-white"
    >
      {/* Masked wrapper so blurred bars fade neatly to 0 opacity at the bottom edge */}
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.5) 8%, black 22%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.5) 8%, black 22%, black 100%)",
        }}
      >
        {/* Left descending bars */}
        <div className="absolute bottom-0 left-0 flex items-end gap-2 sm:gap-3 px-2 sm:px-4 h-full">
          {LEFT_BARS.map((height, i) => (
            <div
              key={`l-${i}`}
              className="w-8 sm:w-12 md:w-16 rounded-t-2xl blur-[10px] sm:blur-[14px]"
              style={{
                height,
                background:
                  "linear-gradient(to top, rgba(15, 43, 94, 0.42) 0%, rgba(26, 138, 158, 0.26) 48%, rgba(230, 240, 244, 0) 100%)",
              }}
            />
          ))}
        </div>

        {/* Right ascending bars */}
        <div className="absolute bottom-0 right-0 flex items-end gap-2 sm:gap-3 px-2 sm:px-4 h-full">
          {RIGHT_BARS.map((height, i) => (
            <div
              key={`r-${i}`}
              className="w-8 sm:w-12 md:w-16 rounded-t-2xl blur-[10px] sm:blur-[14px]"
              style={{
                height,
                background:
                  "linear-gradient(to top, rgba(15, 43, 94, 0.42) 0%, rgba(26, 138, 158, 0.26) 48%, rgba(230, 240, 244, 0) 100%)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default HeroBarsBackground;
