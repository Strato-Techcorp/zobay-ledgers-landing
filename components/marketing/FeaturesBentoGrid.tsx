"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

interface FeaturesBentoGridProps {
  onNavigate?: (page: string, sec?: string) => void;
}

const REPORT_BARS = [38, 54, 46, 86, 64, 76];

export default function FeaturesBentoGrid({ onNavigate }: FeaturesBentoGridProps) {
  const [pulseStep, setPulseStep] = useState(0);
  const [inView, setInView] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const cardInitial = prefersReducedMotion ? false : { opacity: 0, y: 16 };

  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;
    const id = setInterval(() => {
      if (!document.hidden) {
        setPulseStep((prev) => (prev + 1) % 6);
      }
    }, 1800);
    return () => clearInterval(id);
  }, [inView, prefersReducedMotion]);

  const showEInvoice = pulseStep >= 3;

  const goProduct = (sec: string) => (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate("Product", sec);
    }
  };

  return (
    <div ref={gridRef} className="w-full space-y-5">
      {/* ================= ROW 1: 8 cols + 4 cols ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 1. GST Invoicing (Wide 8-col card) */}
        <motion.div
          initial={cardInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-8 group relative rounded-[20px] border border-[#D5DEEC] bg-white overflow-hidden shadow-[0_6px_24px_rgba(10,38,69,0.03)] bento-card-glow-a transition-all duration-300 flex flex-col justify-between"
        >
          <div className="p-6 sm:p-7 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-[19px] sm:text-[21px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
                Invoices that get the tax right.
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#5B6B85] max-w-[440px] leading-[1.5]">
                CGST, SGST and IGST on every item, automatically.
              </p>
            </div>
          </div>

          {/* Luminous Soft-Edge Gradient Visual Stage (Combo A) */}
          <div
            className="bento-stage-invoices relative mx-4 mb-4 sm:mx-6 sm:mb-6 rounded-[16px] p-5 sm:p-6 overflow-hidden min-h-[250px] flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{
              background:
                "radial-gradient(circle at 12% 15%, rgba(251, 146, 60, 0.12) 0%, transparent 45%), radial-gradient(circle at 88% 85%, rgba(129, 140, 248, 0.12) 0%, transparent 48%), radial-gradient(circle at 50% 50%, rgba(239, 246, 255, 0.45) 0%, #FFFFFF 75%)",
            }}
          >
            {/* Mobile Invoice Card */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full sm:w-[210px] shrink-0 rounded-[16px] border border-white/90 bg-white/95 backdrop-blur-md p-4 shadow-[0_16px_36px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold text-[#0F2B5E]">INV-1042</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F0F4] px-2 py-0.5 text-[9.5px] font-semibold text-[#1A8A9E] shrink-0 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A8A9E] animate-pulse" />
                  Paid
                </span>
              </div>
              <div className="text-[20px] font-bold text-[#0F2B5E] tracking-tight tabular-nums">
                ₹24,080
              </div>
              <div className="text-[10px] text-[#5B6B85] mb-3">Sharma Traders · GST 12%</div>
              <div className="space-y-1.5 border-t border-[#D5DEEC] pt-2.5 text-[10.5px]">
                <div className="flex justify-between">
                  <span className="text-[#5B6B85]">Subtotal</span>
                  <span className="font-semibold text-[#0F2B5E]">₹21,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5B6B85]">CGST + SGST</span>
                  <span className="font-semibold text-[#0F2B5E]">₹2,580</span>
                </div>
              </div>
              <div className="mt-3 rounded-[8px] bg-[#0F2B5E] py-1.5 text-center text-[10.5px] font-semibold text-white">
                Share via WhatsApp
              </div>
            </motion.div>

            {/* Desktop Breakdown Card */}
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="w-full flex-1 rounded-[16px] border border-white/90 bg-white/95 backdrop-blur-md p-4 shadow-[0_16px_36px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-center justify-between pb-2.5 border-b border-[#D5DEEC]">
                <span className="text-[12px] font-semibold text-[#0F2B5E]">Tax Invoice Breakdown</span>
                <span className="inline-flex items-center text-[10px] font-medium text-[#2563eb] bg-[#eff6ff] px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap">
                  Auto GST Split
                </span>
              </div>
              <div className="divide-y divide-[#f3f4f6] text-[11.5px] mt-1">
                {[
                  { label: "Cotton shirts × 20", val: "₹12,000" },
                  { label: "Denim × 10", val: "₹9,500" },
                  { label: "GST 12%", val: "₹2,580" },
                ].map((row, rIdx) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between py-2 px-1.5 rounded-[6px] transition-colors duration-300 ${
                      pulseStep % 3 === rIdx ? "bg-[#eff6ff]" : "bg-transparent"
                    }`}
                  >
                    <span className="text-[#5B6B85]">{row.label}</span>
                    <span className="font-semibold text-[#0F2B5E] tabular-nums">{row.val}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2.5 px-1.5 font-bold text-[#0F2B5E]">
                  <span>Total</span>
                  <span className="tabular-nums">₹24,080</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* 2. Instant Receipts (4-col card) */}
        <motion.div
          initial={cardInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-4 group relative rounded-[20px] border border-[#D5DEEC] bg-white overflow-hidden shadow-[0_6px_24px_rgba(10,38,69,0.03)] bento-card-glow-a transition-all duration-300 flex flex-col justify-between"
        >
          <div className="p-6 sm:p-7 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-[19px] sm:text-[21px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
                Record payment in two taps.
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#5B6B85] leading-[1.5]">
                Share the receipt on WhatsApp before the customer leaves.
              </p>
            </div>
          </div>

          {/* Luminous Soft-Edge Gradient Visual Stage (Combo A) */}
          <div
            className="bento-stage-payments relative mx-4 mb-4 sm:mx-6 sm:mb-6 rounded-[16px] p-5 overflow-hidden min-h-[250px] flex flex-col justify-center gap-3"
            style={{
              background:
                "radial-gradient(circle at 12% 15%, rgba(251, 146, 60, 0.12) 0%, transparent 45%), radial-gradient(circle at 88% 85%, rgba(129, 140, 248, 0.12) 0%, transparent 48%), radial-gradient(circle at 50% 50%, rgba(239, 246, 255, 0.45) 0%, #FFFFFF 75%)",
            }}
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-[14px] border border-white/90 bg-white/95 backdrop-blur-md p-4 shadow-[0_14px_30px_rgba(15,23,42,0.08)] text-center"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F0F4] px-2.5 py-0.5 text-[10px] font-semibold text-[#1A8A9E]">
                <Check className="w-3 h-3" />
                Payment recorded
              </span>
              <div className="mt-2 text-[28px] font-bold text-[#0F2B5E] tracking-[-0.03em] tabular-nums">
                ₹24,500
              </div>
              <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#eff6ff] overflow-hidden">
                <motion.div
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#60a5fa] to-[#2563eb]"
                />
              </div>
            </motion.div>

            <div className="rounded-[12px] border border-white/90 bg-white/95 backdrop-blur-md p-3 shadow-[0_10px_24px_rgba(15,23,42,0.06)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#2563eb] animate-ping" />
                <span className="text-[11px] font-semibold text-[#0F2B5E]">50K+ Businesses</span>
              </div>
              <span className="text-[10.5px] font-medium text-[#2563eb]">Billing daily</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ================= ROW 2: 3 Equal Columns ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* 3. Smart Inventory */}
        <motion.div
          initial={cardInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.04 }}
          className="group rounded-[20px] border border-[#D5DEEC] bg-white overflow-hidden shadow-[0_6px_24px_rgba(10,38,69,0.03)] bento-card-glow-b transition-all duration-300 flex flex-col justify-between"
        >
          <div className="p-6 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[18px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
                Stock that updates itself.
              </h3>
              <p className="mt-1.5 text-[13px] text-[#5B6B85] leading-[1.5]">
                Sell an item, the count drops. Low stock, flagged.
              </p>
            </div>
          </div>

          {/* Luminous Soft-Edge Gradient Visual Stage (Combo B) */}
          <div
            className="bento-stage-stock mx-4 mb-4 rounded-[14px] p-4 min-h-[195px] flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.09) 0%, transparent 45%), radial-gradient(circle at 85% 18%, rgba(29, 78, 216, 0.08) 0%, transparent 45%), #FFFFFF",
            }}
          >
            <div className="w-full rounded-[12px] border border-white/90 bg-white/95 backdrop-blur-md p-3.5 shadow-[0_12px_28px_rgba(15,23,42,0.08)]">
              <div className="text-[11px] font-semibold text-[#0F2B5E] mb-2">Stock levels</div>
              <div className="divide-y divide-[#f3f4f6] text-[11.5px]">
                <div className="flex justify-between py-1.5">
                  <span className="text-[#5B6B85]">Cotton shirts</span>
                  <span className="font-semibold text-[#0F2B5E] tabular-nums">148</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-[#5B6B85]">Denim jeans</span>
                  <span className="font-semibold text-[#0F2B5E] tabular-nums">62</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-[#5B6B85]">Canvas shoes</span>
                  <motion.span
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="inline-flex items-center rounded-full bg-[#fef2f2] px-2 py-0.5 text-[10px] font-semibold text-[#dc2626] shrink-0 whitespace-nowrap"
                  >
                    Low · 12
                  </motion.span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4. Purchases & Bills */}
        <motion.div
          initial={cardInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="group rounded-[20px] border border-[#D5DEEC] bg-white overflow-hidden shadow-[0_6px_24px_rgba(10,38,69,0.03)] bento-card-glow-b transition-all duration-300 flex flex-col justify-between"
        >
          <div className="p-6 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[18px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
                Buy with a paper trail.
              </h3>
              <p className="mt-1.5 text-[13px] text-[#5B6B85] leading-[1.5]">
                RFQ to purchase order to bill, all linked.
              </p>
            </div>
          </div>

          {/* Luminous Soft-Edge Gradient Visual Stage (Combo B) */}
          <div
            className="bento-stage-purchases mx-4 mb-4 rounded-[14px] p-4 min-h-[195px] flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.09) 0%, transparent 45%), radial-gradient(circle at 85% 18%, rgba(29, 78, 216, 0.08) 0%, transparent 45%), #FFFFFF",
            }}
          >
            <div className="w-full rounded-[12px] border border-white/90 bg-white/95 backdrop-blur-md p-3.5 shadow-[0_12px_28px_rgba(15,23,42,0.08)]">
              <div className="text-[11px] font-semibold text-[#0F2B5E] mb-2">Purchase orders</div>
              <div className="divide-y divide-[#f3f4f6] text-[11px]">
                {[
                  { name: "PO-218 · Patel Hardware", chip: "Sent", cls: "bg-[#eff6ff] text-[#2563eb]" },
                  { name: "PO-219 · Iyer Textiles", chip: "Received", cls: "bg-[#E6F0F4] text-[#1A8A9E]" },
                  { name: "PO-220 · Singh Agro", chip: "Overdue", cls: "bg-[#fef2f2] text-[#dc2626]" },
                ].map((po, pIdx) => (
                  <div
                    key={po.name}
                    className={`flex items-center justify-between py-1.5 px-1 rounded-[5px] transition-colors duration-300 ${
                      pulseStep % 3 === pIdx ? "bg-[#f8fafc]" : ""
                    }`}
                  >
                    <span className="text-[#5B6B85] truncate pr-2">{po.name}</span>
                    <span className={`inline-flex items-center shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[9.5px] font-semibold ${po.cls}`}>
                      {po.chip}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* 5. E-way Bills & E-Invoice (Animated alternating preview) */}
        <motion.div
          initial={cardInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="group rounded-[20px] border border-[#D5DEEC] bg-white overflow-hidden shadow-[0_6px_24px_rgba(10,38,69,0.03)] bento-card-glow-c transition-all duration-300 flex flex-col justify-between"
        >
          <div className="p-6 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[18px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
                E-way bills &amp; IRN in one click.
              </h3>
              <p className="mt-1.5 text-[13px] text-[#5B6B85] leading-[1.5]">
                Generate e-way bills and e-invoices from the invoice. Checked before they go.
              </p>
            </div>
          </div>

          {/* Luminous Soft-Edge Gradient Visual Stage (Combo C) */}
          <div
            className="bento-stage-eway mx-4 mb-4 rounded-[14px] p-4 min-h-[195px] flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 8% 92%, rgba(251, 113, 133, 0.10) 0%, transparent 42%), radial-gradient(circle at 92% 88%, rgba(59, 130, 246, 0.10) 0%, transparent 45%), radial-gradient(circle at 50% 35%, #FFFFFF 45%, #F8FAFC 100%)",
            }}
          >
            <AnimatePresence mode="wait">
              {!showEInvoice ? (
                <motion.div
                  key="eway"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="w-full rounded-[12px] border border-white/90 bg-white/95 backdrop-blur-md p-3.5 shadow-[0_12px_28px_rgba(15,23,42,0.08)]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-[#0F2B5E]">E-way bill</span>
                    <span className="inline-flex items-center shrink-0 whitespace-nowrap rounded-full bg-[#E6F0F4] px-2 py-0.5 text-[9.5px] font-semibold text-[#1A8A9E]">
                      Generated
                    </span>
                  </div>
                  <div className="divide-y divide-[#f3f4f6] text-[11px]">
                    <div className="flex justify-between py-1.5">
                      <span className="text-[#5B6B85]">Consignment</span>
                      <span className="font-semibold text-[#0F2B5E]">₹84,500</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-[#5B6B85]">Vehicle</span>
                      <span className="font-semibold text-[#0F2B5E]">MH 12 AB 1234</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-[#5B6B85]">Valid till</span>
                      <span className="font-semibold text-[#0F2B5E]">Valid 30 days</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="einvoice"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="w-full rounded-[12px] border border-white/90 bg-white/95 backdrop-blur-md p-3.5 shadow-[0_12px_28px_rgba(15,23,42,0.08)]"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[11px] font-semibold text-[#0F2B5E]">E-invoice INV-1042</span>
                    <span className="inline-flex items-center shrink-0 whitespace-nowrap rounded-full bg-[#E6F0F4] px-2 py-0.5 text-[9.5px] font-semibold text-[#1A8A9E]">
                      IRN generated
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 21 21"
                      width="56"
                      height="56"
                      className="shrink-0 bg-white border border-[#D5DEEC] rounded-[8px] p-1"
                    >
                      <g fill="#0F2B5E">
                        <rect x="0" y="7" width="1" height="1" />
                        <rect x="0" y="10" width="1" height="1" />
                        <rect x="1" y="7" width="1" height="1" />
                        <rect x="3" y="9" width="1" height="1" />
                        <rect x="5" y="7" width="1" height="1" />
                        <rect x="8" y="4" width="1" height="1" />
                        <rect x="8" y="9" width="1" height="1" />
                        <rect x="9" y="1" width="1" height="1" />
                        <rect x="10" y="5" width="1" height="1" />
                        <rect x="10" y="12" width="1" height="1" />
                        <rect x="13" y="9" width="1" height="1" />
                        <rect x="15" y="10" width="1" height="1" />
                        <rect x="18" y="9" width="1" height="1" />
                        <rect x="19" y="14" width="1" height="1" />
                        <path
                          d="M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2z"
                          fillRule="evenodd"
                        />
                      </g>
                    </svg>
                    <div className="min-w-0 text-[10.5px]">
                      <div className="text-[#5B6B85]">IRN</div>
                      <div className="font-bold text-[#0F2B5E] truncate">9f3a6c1e…b7d204c1</div>
                      <div className="text-[#5B6B85] mt-0.5">Ack no. 112410087431</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* ================= ROW 3: Full-Width Reports Card ================= */}
      <motion.div
        initial={cardInitial}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="group rounded-[20px] border border-[#D5DEEC] bg-white overflow-hidden shadow-[0_6px_24px_rgba(10,38,69,0.03)] bento-card-glow-c transition-all duration-300"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Copy & Checklist */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
                Know your profit today.
              </h3>
              <p className="mt-2 text-[13.5px] text-[#5B6B85] leading-[1.55]">
                Profit, tax and dues, without waiting for month-end.
              </p>

              <ul className="mt-5 space-y-2.5 text-[13px] text-[#374151]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1A8A9E] shrink-0" />
                  <span>Profit &amp; Loss and Balance Sheet</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1A8A9E] shrink-0" />
                  <span>GST payable and input credit</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1A8A9E] shrink-0" />
                  <span>Party balances and stock value</span>
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <a
                className="btn dk"
                href="/Product/features"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("Product", "features");
                  }
                }}
              >
                See all features
              </a>
            </div>
          </div>

          {/* Right Luminous Soft-Edge Gradient Stage (Combo C) */}
          <div
            className="bento-stage-reports lg:col-span-7 m-4 sm:m-5 lg:ml-0 rounded-[16px] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-center gap-4 overflow-hidden"
            style={{
              background:
                "radial-gradient(circle at 8% 92%, rgba(251, 113, 133, 0.10) 0%, transparent 42%), radial-gradient(circle at 92% 88%, rgba(59, 130, 246, 0.10) 0%, transparent 45%), radial-gradient(circle at 50% 35%, #FFFFFF 45%, #F8FAFC 100%)",
            }}
          >
            {/* Floating Profit Card with Animated Bars */}
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full sm:w-[260px] rounded-[14px] border border-white/90 bg-white/95 backdrop-blur-md p-4 shadow-[0_16px_36px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-center justify-between text-[11px] text-[#5B6B85]">
                <span>Profit this month</span>
                <span className="inline-flex items-center shrink-0 whitespace-nowrap rounded-full bg-[#E6F0F4] px-2 py-0.5 text-[9.5px] font-semibold text-[#1A8A9E]">
                  +14.2%
                </span>
              </div>
              <div className="mt-1 text-[26px] font-bold text-[#0F2B5E] tracking-[-0.03em] tabular-nums">
                ₹1,82,400
              </div>
              <div className="mt-4 h-[76px] flex items-end gap-2">
                {REPORT_BARS.map((height, bIdx) => (
                  <motion.div
                    key={bIdx}
                    style={{ height: `${height}%` }}
                    initial={prefersReducedMotion ? false : { scaleY: 0.25 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.5, delay: bIdx * 0.06 }}
                    className={`flex-1 origin-bottom rounded-[5px] ${
                      bIdx === 3
                        ? "bg-[#2563eb]"
                        : pulseStep === bIdx
                        ? "bg-[#60a5fa]"
                        : "bg-[#dbeafe]"
                    } transition-colors duration-300`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Summary Breakdown Card */}
            <div className="w-full flex-1 rounded-[14px] border border-white/90 bg-white/95 backdrop-blur-md p-4 shadow-[0_14px_30px_rgba(15,23,42,0.08)]">
              <div className="text-[11.5px] font-semibold text-[#0F2B5E] pb-2 border-b border-[#D5DEEC]">
                GST &amp; Cash Summary
              </div>
              <div className="divide-y divide-[#f3f4f6] text-[11.5px] mt-1">
                <div className="flex justify-between py-2">
                  <span className="text-[#5B6B85]">Sales</span>
                  <span className="font-semibold text-[#0F2B5E] tabular-nums">₹4,82,000</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#5B6B85]">Input credit</span>
                  <span className="font-semibold text-[#1A8A9E] tabular-nums">₹31,400</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#5B6B85]">Net GST payable</span>
                  <span className="font-semibold text-[#0F2B5E] tabular-nums">₹16,800</span>
                </div>
                <div className="flex justify-between pt-2 font-bold text-[#0F2B5E]">
                  <span>Closing balance</span>
                  <span className="tabular-nums">₹1,30,100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
