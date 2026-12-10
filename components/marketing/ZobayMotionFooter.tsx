"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import ZobayLogo from "./ZobayLogo";
import { Wordmark } from "@/components/prestigeui/footer-wordmark";
import {
  SocialLinks,
  accentVars,
  ring,
  scrollToTop,
} from "@/components/prestigeui/footer-ui";

interface ZobayMotionFooterProps {
  onNavigate: (page: string, sec?: string) => void;
}

export default function ZobayMotionFooter({ onNavigate }: ZobayMotionFooterProps) {
  const footerRef = React.useRef<HTMLElement>(null);

  const nav = (page: string, sec?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onNavigate(page, sec);
  };

  return (
    <footer
      ref={footerRef}
      className={cn(
        "dark w-full mt-0 overflow-hidden font-sans bg-[#0F2B5E] border-t border-[#0A1A33] text-[#B4C4E0] [--background:#0F2B5E] [--foreground:#ffffff] [--border:#0A1A33]",
        accentVars,
        "[--footer-accent:#1A8A9E] dark:[--footer-accent:#1A8A9E]",
      )}
    >
      <div className="container-x py-12 sm:py-16">
        {/* ================= MAIN SECTION: BRAND LEFT + 4 COLUMNS RIGHT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-12">
          {/* Left Column: Brand Logo, Description & Social Links */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a
              href="/"
              onClick={nav("Home")}
              className="inline-flex items-center no-underline mb-4"
            >
              <ZobayLogo variant="dark" />
            </a>

            <p className="text-[13.5px] leading-relaxed text-[#B4C4E0] max-w-[270px] mb-4">
              Billing, GST compliance, inventory, and party ledgers built for Indian businesses.
            </p>

            <div className="space-y-4 mb-6 max-w-[340px]">
              <div>
                <h4 className="text-[12px] font-semibold text-white tracking-wide mb-1">
                  Address
                </h4>
                <p className="text-[12.5px] leading-relaxed text-[#B4C4E0]">
                  67, Queens Rd, Tasker Town, Shivaji Nagar,
                  <br />
                  Bengaluru, Karnataka 560051
                </p>
              </div>

              <div className="flex flex-wrap items-start gap-x-6 gap-y-3">
                <div>
                  <h4 className="text-[12px] font-semibold text-white tracking-wide mb-1">
                    Phone
                  </h4>
                  <a
                    href="tel:+919845066216"
                    className="text-[12.5px] text-[#B4C4E0] hover:text-white transition-colors whitespace-nowrap"
                  >
                    +91 98450 66216
                  </a>
                </div>

                <div>
                  <h4 className="text-[12px] font-semibold text-white tracking-wide mb-1">
                    Email
                  </h4>
                  <a
                    href="mailto:support.ledgers@zobay.in"
                    className="text-[12.5px] text-[#B4C4E0] hover:text-white transition-colors whitespace-nowrap"
                  >
                    support.ledgers@zobay.in
                  </a>
                </div>
              </div>
            </div>

            <SocialLinks className="text-[#B4C4E0] [&_a]:text-[#B4C4E0] [&_a:hover]:text-white [&_a:hover]:bg-white/10" />
          </div>

          {/* Right Columns: 4 Link Groups */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Column 1: Product */}
            <div>
              <h4 className="text-[13px] font-semibold text-white mb-4 tracking-wide">Product</h4>
              <ul className="space-y-2.5 text-[13px] text-[#B4C4E0]">
                <li>
                  <a
                    href="/Product/invoicing"
                    onClick={nav("Product", "invoicing")}
                    className="hover:text-white transition-colors block"
                  >
                    Invoicing &amp; Quotations
                  </a>
                </li>
                <li>
                  <a
                    href="/Product/gst"
                    onClick={nav("Product", "gst")}
                    className="hover:text-white transition-colors block"
                  >
                    GST &amp; Compliance
                  </a>
                </li>
                <li>
                  <a
                    href="/Product/eway"
                    onClick={nav("Product", "eway")}
                    className="hover:text-white transition-colors block"
                  >
                    E-way Bills
                  </a>
                </li>
                <li>
                  <a
                    href="/Product/einvoice"
                    onClick={nav("Product", "einvoice")}
                    className="hover:text-white transition-colors block"
                  >
                    E-Invoice
                  </a>
                </li>
                <li>
                  <a
                    href="/Product/purchases"
                    onClick={nav("Product", "purchases")}
                    className="hover:text-white transition-colors block"
                  >
                    Purchases &amp; Payments
                  </a>
                </li>
                <li>
                  <a
                    href="/Product/inventory"
                    onClick={nav("Product", "inventory")}
                    className="hover:text-white transition-colors block"
                  >
                    Inventory
                  </a>
                </li>
                <li>
                  <a
                    href="/Product/accounting"
                    onClick={nav("Product", "accounting")}
                    className="hover:text-white transition-colors block"
                  >
                    Accounting &amp; Reports
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Solutions */}
            <div>
              <h4 className="text-[13px] font-semibold text-white mb-4 tracking-wide">Solutions</h4>
              <ul className="space-y-2.5 text-[13px] text-[#B4C4E0]">
                <li>
                  <a
                    href="/Solutions/retail"
                    onClick={nav("Solutions", "retail")}
                    className="hover:text-white transition-colors block"
                  >
                    Retail
                  </a>
                </li>
                <li>
                  <a
                    href="/Solutions/wholesale"
                    onClick={nav("Solutions", "wholesale")}
                    className="hover:text-white transition-colors block"
                  >
                    Wholesale &amp; Distribution
                  </a>
                </li>
                <li>
                  <a
                    href="/Solutions/manufacturing"
                    onClick={nav("Solutions", "manufacturing")}
                    className="hover:text-white transition-colors block"
                  >
                    Manufacturing
                  </a>
                </li>
                <li>
                  <a
                    href="/Solutions/services"
                    onClick={nav("Solutions", "services")}
                    className="hover:text-white transition-colors block"
                  >
                    Services &amp; Freelancers
                  </a>
                </li>
                <li>
                  <a
                    href="/Solutions/businessowners"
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
              <h4 className="text-[13px] font-semibold text-white mb-4 tracking-wide">Resources</h4>
              <ul className="space-y-2.5 text-[13px] text-[#B4C4E0]">
                <li>
                  <a
                    href="/Resources/blog"
                    onClick={nav("Resources", "blog")}
                    className="hover:text-white transition-colors block"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="/Resources/templates"
                    onClick={nav("Resources", "templates")}
                    className="hover:text-white transition-colors block"
                  >
                    Invoice Templates
                  </a>
                </li>
                <li>
                  <a
                    href="/Resources/gstguide"
                    onClick={nav("Resources", "gstguide")}
                    className="hover:text-white transition-colors block"
                  >
                    GST Guide
                  </a>
                </li>
                <li>
                  <a
                    href="/Resources/help"
                    onClick={nav("Resources", "help")}
                    className="hover:text-white transition-colors block"
                  >
                    Help Centre
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: About */}
            <div>
              <h4 className="text-[13px] font-semibold text-white mb-4 tracking-wide">About</h4>
              <ul className="space-y-2.5 text-[13px] text-[#B4C4E0]">
                <li>
                  <a
                    href="/About"
                    onClick={nav("About", "about")}
                    className="hover:text-white transition-colors block"
                  >
                    About Zobay
                  </a>
                </li>
                <li>
                  <a
                    href="/About/vision-mission"
                    onClick={nav("About", "vision-mission")}
                    className="hover:text-white transition-colors block"
                  >
                    Vision &amp; Mission
                  </a>
                </li>
                <li>
                  <a
                    href="/About/contact"
                    onClick={nav("About", "contact")}
                    className="hover:text-white transition-colors block"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="pt-8 border-t border-[#1e222a] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6e7481] text-center sm:text-left">
          <div>© 2026 Zobay, a Fortune Techcorp company.</div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-5 sm:gap-8">
            <a href="/Terms" onClick={nav("Terms")} className="text-[#6e7481] hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="/Privacy" onClick={nav("Privacy")} className="text-[#6e7481] hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/Cookies" onClick={nav("Cookies")} className="text-[#6e7481] hover:text-white transition-colors">
              Cookies
            </a>
            <a href="/Refund" onClick={nav("Refund")} className="text-[#6e7481] hover:text-white transition-colors">
              Refund Policy
            </a>

            <button
              type="button"
              onClick={() => scrollToTop(footerRef.current)}
              className={cn(
                "group inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-[#B4C4E0] transition-colors hover:text-[#1A8A9E]",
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
