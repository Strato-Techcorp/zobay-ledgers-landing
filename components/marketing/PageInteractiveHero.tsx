"use client";

import React from "react";
import { PressureGrid } from "@/components/prestigeui/background-grid";
import { appRoute } from "@/lib/appUrl";

export interface PageInteractiveHeroProps {
  pill: string;
  title: string;
  description: string;
  primaryBtnText?: string;
  primaryBtnHref?: string;
  secondaryBtnText?: string;
  secondaryBtnHref?: string;
  secondaryBtnScroll?: string;
}

export function PageInteractiveHero({
  pill,
  title,
  description,
  primaryBtnText = "Get Started Free",
  primaryBtnHref = appRoute("/register"),
  secondaryBtnText,
  secondaryBtnHref,
  secondaryBtnScroll,
}: PageInteractiveHeroProps) {
  return (
    <PressureGrid
      className="flex min-h-[520px] md:min-h-[600px] items-center justify-center bg-white cursor-crosshair select-none"
      cellSize={24} // exact 24px cell size
      accent="Cobalt" // Cobalt accent (#2563eb)
      depth={1.0} // 1.0x depth
      interactive={true} // on
      ripples={true} // on
      idle={true} // on
      strokeColor="rgba(0, 0, 0, 0.06)" // light subtle grid lines
    >
      <div className="max-w-4xl px-6 py-20 text-center mx-auto flex flex-col items-center">
        {/* Pill */}
        <span className="pill light-pill mb-3">
          <i></i>{pill}
        </span>

        {/* Heading in One Line, No Shadow */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-[1.14] whitespace-nowrap select-none"
          style={{ letterSpacing: "-0.035em", textShadow: "none" }}
        >
          {title}
        </h1>

        {/* Description */}
        <p className="mt-4 text-sm sm:text-base text-neutral-500 max-w-xl mx-auto leading-relaxed select-none">
          {description}
        </p>

        {/* Action Buttons: 1st solid black with 100% visible white text, 2nd light outline with dark text */}
        {(primaryBtnText || secondaryBtnText) && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
            {primaryBtnText && (
              <a
                href={primaryBtnHref}
                className="pressure-hero-btn-primary"
                style={{
                  backgroundColor: "#101114",
                  color: "#ffffff",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 28px",
                  borderRadius: "9999px",
                  fontSize: "14px",
                  fontWeight: 500,
                  textDecoration: "none",
                  boxShadow: "0 4px 14px rgba(0, 0, 0, 0.16)",
                  transition: "all 0.2s ease",
                }}
              >
                {primaryBtnText}
              </a>
            )}
            {secondaryBtnText && (
              <a
                href={secondaryBtnHref}
                data-scroll={secondaryBtnScroll}
                className="pressure-hero-btn-secondary"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  color: "#101114",
                  border: "1px solid rgba(0, 0, 0, 0.15)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 28px",
                  borderRadius: "9999px",
                  fontSize: "14px",
                  fontWeight: 500,
                  textDecoration: "none",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                  transition: "all 0.2s ease",
                }}
              >
                {secondaryBtnText}
              </a>
            )}
          </div>
        )}
      </div>
    </PressureGrid>
  );
}

export default PageInteractiveHero;
