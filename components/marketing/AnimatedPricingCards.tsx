"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import NumberFlow from "@number-flow/react";
import { Check } from "lucide-react";

interface AnimatedPricingCardsProps {
  onRegisterClick?: () => void;
}

export default function AnimatedPricingCards({ onRegisterClick }: AnimatedPricingCardsProps) {
  const [billingPeriod, setBillingPeriod] = useState<"m" | "y">("m");

  const handlePeriodChange = (period: "m" | "y", e?: React.MouseEvent) => {
    setBillingPeriod(period);
    if (period === "y") {
      const rect = e?.currentTarget?.getBoundingClientRect();
      const x = rect ? (rect.left + rect.width / 2) / window.innerWidth : 0.5;
      const y = rect ? (rect.top + rect.height / 2) / window.innerHeight : 0.35;
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { x, y },
        colors: ["#101114", "#4b5563", "#9ca3af", "#10b981", "#3b6cf6"],
        ticks: 200,
        gravity: 1.1,
        decay: 0.94,
        shapes: ["circle"],
      });
    }
  };

  return (
    <div
      className="relative left-1/2 -translate-x-1/2 w-screen px-5 py-12 sm:px-10 sm:py-16 lg:px-16 bg-gradient-to-b from-[#f5f6f8] via-[#f8f9fa] to-[#f1f3f5]"
    >
      <style>{`
        .pricing-outline-btn {
          color: #101114 !important;
          background-color: #ffffff !important;
        }
        .pricing-outline-btn:hover {
          color: #ffffff !important;
          background-color: #101114 !important;
          border-color: #101114 !important;
        }
      `}</style>
      {/* Top Toggle Pill */}
      <div className="flex justify-center mb-10 sm:mb-12">
        <div className="inline-flex items-center rounded-[12px] border border-[#e4e5ec] bg-white p-1 shadow-[0_2px_8px_rgba(16,17,20,0.04)]">
          <button
            type="button"
            aria-pressed={billingPeriod === "m"}
            onClick={(e) => handlePeriodChange("m", e)}
            className={`rounded-[9px] px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${billingPeriod === "m"
                ? "bg-[#101114] text-white font-semibold shadow-xs"
                : "text-[#6b7280] hover:text-[#101114]"
              }`}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={billingPeriod === "y"}
            onClick={(e) => handlePeriodChange("y", e)}
            className={`inline-flex items-center gap-2 rounded-[9px] px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${billingPeriod === "y"
                ? "bg-[#101114] text-white font-semibold shadow-xs"
                : "text-[#6b7280] hover:text-[#101114]"
              }`}
          >
            <span>Yearly</span>
            <span className="rounded-full bg-[#e6f5ec] px-2 py-0.5 text-[11px] font-semibold text-[#15803d]">
              2 months free
            </span>
          </button>
        </div>
      </div>

      {/* Stepped 4-Column Pricing Grid (wider, uniform border radius, bottom-aligned) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-5 lg:items-end max-w-[1340px] mx-auto">
        {/* 1. Starter Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-white border border-[#e6e6ec] hover:border-[#101114]/35 rounded-[18px] p-6 sm:p-8 flex flex-col justify-between lg:min-h-[435px] shadow-[0_6px_24px_rgba(16,17,20,0.03)] hover:shadow-[0_18px_40px_rgba(16,17,20,0.09)] transition-[border-color,box-shadow] duration-300"
        >
          <div>
            <h3 className="text-[20px] font-semibold text-[#101114] tracking-[-0.02em]">
              Starter
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#6b7280]">
              For solo owners.
            </p>

            <div className="mt-5 flex items-baseline gap-1.5">
              <span className="text-[36px] font-bold tracking-[-0.03em] text-[#101114]">
                ₹0
              </span>
              <span className="text-[13px] text-[#6b7280]">
                {billingPeriod === "y" ? "/year" : "/month"}
              </span>
            </div>

            <Link
              href="/register"
              onClick={onRegisterClick}
              className="pricing-outline-btn mt-5 block w-full rounded-[10px] border border-[#d9dce3] hover:-translate-y-0.5 py-2.5 text-center text-[13.5px] font-semibold transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              Get Started Free
            </Link>

            <div className="my-6 h-[1px] bg-[#f0f1f5]" />

            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6b7280] mb-3.5">
              Starter includes
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#374151]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>50 invoices a month</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>1 user</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Basic reports</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Quotations and credit notes</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Email support</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* 2. Business Card (Recommended, Slowly Moving Black/Metallic Gradient Border) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -6 }}
          viewport={{ once: true }}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            opacity: { duration: 0.45, delay: 0.08 },
            y: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
            backgroundPosition: { duration: 6, repeat: Infinity, ease: "linear" },
          }}
          className="relative z-10 rounded-[18px] p-[2px] lg:min-h-[490px] shadow-[0_20px_50px_rgba(16,17,20,0.14)] hover:shadow-[0_24px_56px_rgba(16,17,20,0.22)] transition-shadow duration-300"
          style={{
            backgroundImage:
              "linear-gradient(120deg, #101114, #6b7280, #101114, #9ca3af, #101114)",
            backgroundSize: "300% 300%",
          }}
        >
          <div className="h-full w-full rounded-[16px] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[20px] font-semibold text-[#101114] tracking-[-0.02em]">
                  Business
                </h3>
                <span className="inline-flex items-center rounded-full bg-[#0B7A3E] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.05em] text-white">
                  Most popular
                </span>
              </div>

              <p className="mt-1.5 text-[13px] leading-[1.5] text-[#6b7280]">
                For teams that bill daily.
              </p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-[36px] font-bold tracking-[-0.03em] text-[#101114]">
                  ₹
                </span>
                <span className="text-[36px] font-bold tracking-[-0.03em] text-[#101114]">
                  <NumberFlow
                    value={billingPeriod === "y" ? 4990 : 499}
                    format={{ useGrouping: true }}
                    transformTiming={{ duration: 450, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                  />
                </span>
                <span className="text-[13px] text-[#6b7280] ml-0.5">
                  {billingPeriod === "y" ? "/year" : "/month"}
                </span>
              </div>

              <Link
                href="/register"
                onClick={onRegisterClick}
                style={{
                  color: "#ffffff",
                  background: "#101114",
                }}
                className="mt-5 block w-full rounded-[10px] py-2.5 text-center text-[13.5px] font-semibold transition-all duration-200 shadow-[0_10px_24px_rgba(16,17,20,0.22)] hover:shadow-[0_14px_30px_rgba(16,17,20,0.34)] hover:bg-[#23252d] hover:-translate-y-0.5"
              >
                Get Started Free
              </Link>

              <div className="my-6 h-[1px] bg-[#f0f1f5]" />

              <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6b7280] mb-3.5">
                Business adds
              </div>
              <ul className="space-y-2.5 text-[13px] text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                  <span>Unlimited invoices</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                  <span>GST and e-way bills</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                  <span>E-invoice</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                  <span>Inventory and purchases</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                  <span>5 staff users</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                  <span>Full accounting reports</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* 3. Enterprise Card (Tallest stepped card, uniform radius) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-white border border-[#e6e6ec] hover:border-[#101114]/35 rounded-[18px] p-6 sm:p-8 flex flex-col justify-between lg:min-h-[535px] shadow-[0_6px_24px_rgba(16,17,20,0.03)] hover:shadow-[0_18px_40px_rgba(16,17,20,0.09)] transition-[border-color,box-shadow] duration-300"
        >
          <div>
            <h3 className="text-[20px] font-semibold text-[#101114] tracking-[-0.02em]">
              Enterprise
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#6b7280]">
              For many businesses.
            </p>

            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-[36px] font-bold tracking-[-0.03em] text-[#101114]">
                ₹
              </span>
              <span className="text-[36px] font-bold tracking-[-0.03em] text-[#101114]">
                <NumberFlow
                  value={billingPeriod === "y" ? 14990 : 1499}
                  format={{ useGrouping: true }}
                  transformTiming={{ duration: 450, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                />
              </span>
              <span className="text-[13px] text-[#6b7280] ml-0.5">
                {billingPeriod === "y" ? "/year" : "/month"}
              </span>
            </div>

            <Link
              href="/register"
              onClick={onRegisterClick}
              className="pricing-outline-btn mt-5 block w-full rounded-[10px] border border-[#d9dce3] hover:-translate-y-0.5 py-2.5 text-center text-[13.5px] font-semibold transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              Get Started Free
            </Link>

            <div className="my-6 h-[1px] bg-[#f0f1f5]" />

            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6b7280] mb-3.5">
              Enterprise adds
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#374151]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Everything in Business</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Unlimited users</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Multiple businesses</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Online store</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Custom roles and access</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Dedicated manager</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* 4. Custom Card (Tallest stepped card, uniform radius) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-white border border-[#e6e6ec] hover:border-[#101114]/35 rounded-[18px] p-6 sm:p-8 flex flex-col justify-between lg:min-h-[565px] shadow-[0_6px_24px_rgba(16,17,20,0.03)] hover:shadow-[0_18px_40px_rgba(16,17,20,0.09)] transition-[border-color,box-shadow] duration-300"
        >
          <div>
            <h3 className="text-[20px] font-semibold text-[#101114] tracking-[-0.02em]">
              Custom
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#6b7280]">
              Tailored for large organizations.
            </p>

            <div className="mt-5 flex items-baseline gap-1.5">
              <span className="text-[36px] font-bold tracking-[-0.03em] text-[#101114]">
                Custom
              </span>
              <span className="text-[13px] text-[#6b7280]">
                pricing
              </span>
            </div>

            <a
              href="#/Company/contact"
              className="pricing-outline-btn mt-5 block w-full rounded-[10px] border border-[#d9dce3] hover:-translate-y-0.5 py-2.5 text-center text-[13.5px] font-semibold transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              Talk to Sales
            </a>

            <div className="my-6 h-[1px] bg-[#f0f1f5]" />

            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6b7280] mb-3.5">
              Custom includes
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#374151]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Everything in Enterprise</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Custom ERP &amp; API integrations</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Dedicated cloud &amp; SLA</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Custom workflows &amp; approvals</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>White-label &amp; custom domain</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>24/7 priority phone support</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B7A3E] shrink-0 mt-0.5" />
                <span>Dedicated onboarding &amp; training</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
