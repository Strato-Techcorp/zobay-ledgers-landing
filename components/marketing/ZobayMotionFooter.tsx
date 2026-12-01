"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Wordmark, useClock } from "@/components/prestigeui/footer-wordmark";
import { accentVars, preventPlaceholder, ring, scrollToTop } from "@/components/prestigeui/footer-ui";

interface ZobayMotionFooterProps {
  onNavigate: (page: string, sec?: string) => void;
}

export default function ZobayMotionFooter({ onNavigate }: ZobayMotionFooterProps) {
  const footerRef = React.useRef<HTMLElement>(null);
  const time = useClock("Asia/Kolkata");

  const nav = (page: string, sec?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(page, sec);
  };

  return (
    <footer
      ref={footerRef}
      className={cn(
        "dark w-full mt-0 overflow-hidden font-sans bg-[#0d0e12] border-t border-[#1e222a] text-[#9aa0a6] [--background:#0d0e12] [--foreground:#f4f5f7] [--border:#1e222a]",
        accentVars,
      )}
    >
      <div className="container-x py-10 sm:py-14 lg:py-16">
        {/* ================= TOP SECTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start pb-10 sm:pb-16">
          {/* Left Column: Heading, Newsletter Form & Consent */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15] mb-6 sm:mb-8">
              Start billing smarter
              <br />
              today.
            </h2>

            {/* Newsletter Container */}
            <form
              noValidate
              className="nl flex items-center gap-2 bg-[#17191f] border border-[#262a34] rounded-[16px] p-1.5 max-w-md w-full focus-within:border-[#404656] transition-colors"
              style={{ borderRadius: "16px" }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm text-[#101114] placeholder-[#8a8d95] outline-none flex-1 min-w-0 h-[42px]"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#101114",
                  borderRadius: "12px",
                  border: "1px solid #e6e6ec",
                  height: "42px",
                }}
              />
              <button
                type="submit"
                className="bg-white hover:bg-neutral-100 active:scale-95 text-[#101114] font-semibold text-xs sm:text-sm px-4 sm:px-6 h-[42px] transition-all flex-shrink-0 cursor-pointer shadow-sm"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#101114",
                  borderRadius: "12px",
                  border: "1px solid #e6e6ec",
                  height: "42px",
                }}
              >
                Subscribe
              </button>
            </form>

            {/* Consent Notice */}
            <p className="text-xs text-[#717885] mt-3">
              By subscribing you agree to our{" "}
              <a
                href="#/Privacy"
                onClick={nav("Privacy")}
                className="text-[#9aa0a6] hover:text-white underline decoration-[#404656] hover:decoration-white transition-colors"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>

          {/* Right Column: Contact Details (2 columns) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 pt-2 lg:pt-3">
            {/* Location & Email */}
            <div className="space-y-5 sm:space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-white tracking-wide mb-1.5 sm:mb-2">Location</h4>
                <p className="text-xs text-[#9aa0a6] leading-relaxed">
                  67, Queens Rd, Tasker Town, Shivaji Nagar,
                  <br />
                  Bengaluru, Karnataka 560051
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white tracking-wide mb-1.5 sm:mb-2">Email</h4>
                <a
                  href="mailto:support.ledgers@zobay.in"
                  className="text-xs text-[#9aa0a6] hover:text-white transition-colors"
                >
                  support.ledgers@zobay.in
                </a>
              </div>
            </div>

            {/* Call us & Working hours */}
            <div className="space-y-5 sm:space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-white tracking-wide mb-1.5 sm:mb-2">Call us</h4>
                <p className="text-xs text-[#9aa0a6]">+919845066216</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white tracking-wide mb-1.5 sm:mb-2">Working hours</h4>
                <p className="text-xs text-[#9aa0a6] leading-relaxed">Mon – Sat, 9:00 AM – 6:00 PM IST</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MIDDLE SECTION: 4 COLUMNS ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 pt-8 sm:pt-12 pb-10 sm:pb-16 border-t border-[#181b22]">
          {/* Column 1: Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wide">Product</h4>
            <ul className="space-y-2.5 text-xs text-[#9aa0a6]">
              <li>
                <a href="#/Product" onClick={nav("Product")} className="hover:text-white transition-colors block">
                  Overview
                </a>
              </li>
              <li>
                <a
                  href="#/Product/invoicing"
                  onClick={nav("Product", "invoicing")}
                  className="hover:text-white transition-colors block"
                >
                  Invoicing &amp; Quotations
                </a>
              </li>
              <li>
                <a href="#/Product/gst" onClick={nav("Product", "gst")} className="hover:text-white transition-colors block">
                  GST &amp; Compliance
                </a>
              </li>
              <li>
                <a
                  href="#/Product/purchases"
                  onClick={nav("Product", "purchases")}
                  className="hover:text-white transition-colors block"
                >
                  Purchases &amp; Payments
                </a>
              </li>
              <li>
                <a
                  href="#/Product/inventory"
                  onClick={nav("Product", "inventory")}
                  className="hover:text-white transition-colors block"
                >
                  Inventory
                </a>
              </li>
              <li>
                <a
                  href="#/Product/features"
                  onClick={nav("Product", "features")}
                  className="hover:text-white transition-colors block"
                >
                  See all features
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wide">Solutions</h4>
            <ul className="space-y-2.5 text-xs text-[#9aa0a6]">
              <li>
                <a
                  href="#/Solutions/retail"
                  onClick={nav("Solutions", "retail")}
                  className="hover:text-white transition-colors block"
                >
                  Retail
                </a>
              </li>
              <li>
                <a
                  href="#/Solutions/wholesale"
                  onClick={nav("Solutions", "wholesale")}
                  className="hover:text-white transition-colors block"
                >
                  Wholesale &amp; Distribution
                </a>
              </li>
              <li>
                <a
                  href="#/Solutions/manufacturing"
                  onClick={nav("Solutions", "manufacturing")}
                  className="hover:text-white transition-colors block"
                >
                  Manufacturing
                </a>
              </li>
              <li>
                <a
                  href="#/Solutions/services"
                  onClick={nav("Solutions", "services")}
                  className="hover:text-white transition-colors block"
                >
                  Services &amp; Freelancers
                </a>
              </li>
              <li>
                <a
                  href="#/Solutions/businessowners"
                  onClick={nav("Solutions", "businessowners")}
                  className="hover:text-white transition-colors block"
                >
                  Business Owners
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wide">Resources</h4>
            <ul className="space-y-2.5 text-xs text-[#9aa0a6]">
              <li>
                <a
                  href="#/Resources/blog"
                  onClick={nav("Resources", "blog")}
                  className="hover:text-white transition-colors block"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#/Resources/templates"
                  onClick={nav("Resources", "templates")}
                  className="hover:text-white transition-colors block"
                >
                  Invoice Templates
                </a>
              </li>
              <li>
                <a
                  href="#/Resources/gstguide"
                  onClick={nav("Resources", "gstguide")}
                  className="hover:text-white transition-colors block"
                >
                  GST Guide
                </a>
              </li>
              <li>
                <a
                  href="#/Resources/help"
                  onClick={nav("Resources", "help")}
                  className="hover:text-white transition-colors block"
                >
                  Help Centre
                </a>
              </li>
              <li>
                <a
                  href="#/Resources/stories"
                  onClick={nav("Resources", "stories")}
                  className="hover:text-white transition-colors block"
                >
                  Customer Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wide">Company</h4>
            <ul className="space-y-2.5 text-xs text-[#9aa0a6]">
              <li>
                <a
                  href="#/Company/about"
                  onClick={nav("Company", "about")}
                  className="hover:text-white transition-colors block"
                >
                  About Zobay
                </a>
              </li>
              <li>
                <a
                  href="#/Company/vision"
                  onClick={nav("Company", "vision")}
                  className="hover:text-white transition-colors block"
                >
                  Vision
                </a>
              </li>
              <li>
                <a
                  href="#/Company/mission"
                  onClick={nav("Company", "mission")}
                  className="hover:text-white transition-colors block"
                >
                  Mission
                </a>
              </li>
              <li>
                <a
                  href="#/Company/contact"
                  onClick={nav("Company", "contact")}
                  className="hover:text-white transition-colors block"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#/Company/partners"
                  onClick={nav("Company", "partners")}
                  className="hover:text-white transition-colors block"
                >
                  Partner Program
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="pt-8 border-t border-[#1e222a] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6e7481] text-center sm:text-left">
          <div>© 2026 Zobay, a Fortune Techcorp company.</div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-5 sm:gap-8">
            <a href="#/Terms" onClick={nav("Terms")} className="text-[#6e7481] hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#/Privacy" onClick={nav("Privacy")} className="text-[#6e7481] hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#/Cookies" onClick={nav("Cookies")} className="text-[#6e7481] hover:text-white transition-colors">
              Cookies
            </a>
            <a href="#/Refund" onClick={nav("Refund")} className="text-[#6e7481] hover:text-white transition-colors">
              Refund Policy
            </a>
            <a
              href="#"
              onClick={preventPlaceholder}
              className={cn("rounded-sm text-[#6e7481] transition-colors hover:text-white", ring)}
            >
              Status: <span className="text-[#9aa0a6]">operational</span>
            </a>
            <span className="tabular-nums text-[#6e7481]" suppressHydrationWarning>
              Bengaluru{time ? ` ${time}` : ""}
            </span>
            <button
              type="button"
              onClick={() => scrollToTop(footerRef.current)}
              className={cn(
                "group inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-[#9aa0a6] transition-colors hover:text-white",
                ring,
              )}
            >
              Back to top
              <ArrowUp className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* ================= INTERACTIVE WORDMARK ================= */}
      <div className="px-2 sm:px-4">
        <Wordmark text="Zobay Ledgers" />
      </div>
    </footer>
  );
}
