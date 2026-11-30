"use client";

import React from "react";
import { PressureGrid } from "@/components/prestigeui/background-grid";
import { appRoute } from "@/lib/appUrl";

export function ProductInteractiveHero() {
  return (
    <PressureGrid
      className="flex min-h-[320px] md:min-h-[380px] items-center justify-center bg-white cursor-crosshair select-none"
      cellSize={24} // exact 24px cell size
      accent="Cobalt" // Cobalt accent (#2563eb)
      depth={1.0} // 1.0x depth
      interactive={true} // on
      ripples={true} // on
      idle={true} // on
      fadeEdges="bottom"
      strokeColor="rgba(0, 0, 0, 0.06)" // light subtle grid lines
    >
      <div className="max-w-4xl px-6 py-8 md:py-10 text-center mx-auto flex flex-col items-center">
        {/* Exact original Product Pill */}
        <span className="pill light-pill mb-2.5">
          <i></i>Product
        </span>

        {/* Exact original Heading in One Line, No Shadow */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 leading-[1.14] whitespace-nowrap select-none"
          style={{ letterSpacing: "-0.035em", textShadow: "none" }}
        >
          One app. Your whole business.
        </h1>

        {/* Exact original Description */}
        <p className="mt-3 text-sm sm:text-base text-neutral-500 max-w-xl mx-auto leading-relaxed select-none">
          Sales, purchases, e-way bills, e-invoices, stock and books. All connected.
        </p>

        {/* Action Buttons: 1st solid black with 100% visible white text, 2nd light outline with dark text */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
          <a
            href={appRoute("/register")}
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
            Get Started Free
          </a>
          <a
            href="#features"
            data-scroll="features"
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
            See Features
          </a>
        </div>
      </div>
    </PressureGrid>
  );
}

export default ProductInteractiveHero;
