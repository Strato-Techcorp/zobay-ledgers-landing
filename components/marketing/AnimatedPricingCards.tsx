"use client";

import React, { useEffect, useRef, useState } from "react";
import { appRoute } from "@/lib/appUrl";
import { motion, useInView, useReducedMotion } from "framer-motion";
import NumberFlow from "@number-flow/react";
import { Check } from "lucide-react";

interface AnimatedPricingCardsProps {
  onRegisterClick?: () => void;
}

export default function AnimatedPricingCards({ onRegisterClick }: AnimatedPricingCardsProps) {
  const [billingPeriod, setBillingPeriod] = useState<"m" | "y">("m");
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, amount: "some" });
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (isInView) {
      setHasEntered(true);
      return;
    }
    const checkPosition = () => {
      const el = gridRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= (window.innerHeight || 800) + 80) {
        setHasEntered(true);
      }
    };
    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    return () => window.removeEventListener("scroll", checkPosition);
  }, [isInView]);

  const showCards = Boolean(prefersReducedMotion || isInView || hasEntered);
  const cardInitial = prefersReducedMotion ? false : { opacity: 0, y: 24 };

  const handlePeriodChange = (period: "m" | "y", e?: React.MouseEvent) => {
    setBillingPeriod(period);
    if (period === "y") {
      const rect = e?.currentTarget?.getBoundingClientRect();
      const x = rect ? (rect.left + rect.width / 2) / window.innerWidth : 0.5;
      const y = rect ? (rect.top + rect.height / 2) / window.innerHeight : 0.35;
      import("canvas-confetti").then(({ default: confetti }) => {
        confetti({
          particleCount: 65,
          spread: 75,
          origin: { x, y },
          colors: ["#0F2B5E", "#5B6B85", "#B4C4E0", "#1A8A9E", "#1A8A9E"],
          ticks: 200,
          gravity: 1.1,
          decay: 0.94,
          shapes: ["circle"],
        });
      });
    }
  };

  return (
    <div
      className="container-x py-12 sm:py-16"
    >
      <style>{`
        .pricing-outline-btn {
          color: #0F2B5E !important;
          background-color: #ffffff !important;
        }
        .pricing-outline-btn:hover,
        .pricing-outline-btn:active {
          color: #ffffff !important;
          background-color: #0F2B5E !important;
          border-color: #0F2B5E !important;
        }
      `}</style>
      {/* Top Toggle Pill */}
      <div className="flex justify-center mb-10 sm:mb-12">
        <div className="inline-flex max-w-full flex-wrap justify-center items-center rounded-[12px] border border-[#D5DEEC] bg-white p-1 shadow-[0_2px_8px_rgba(10,38,69,0.04)]">
          <button
            type="button"
            aria-pressed={billingPeriod === "m"}
            onClick={(e) => handlePeriodChange("m", e)}
            className={`whitespace-nowrap rounded-[9px] px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${billingPeriod === "m"
                ? "bg-[#0F2B5E] text-white font-semibold shadow-xs"
                : "text-[#5B6B85] hover:text-[#0F2B5E]"
              }`}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={billingPeriod === "y"}
            onClick={(e) => handlePeriodChange("y", e)}
            className={`whitespace-nowrap inline-flex items-center gap-2 rounded-[9px] px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${billingPeriod === "y"
                ? "bg-[#0F2B5E] text-white font-semibold shadow-xs"
                : "text-[#5B6B85] hover:text-[#0F2B5E]"
              }`}
          >
            <span>Yearly</span>
            <span className="rounded-full bg-[#E6F0F4] px-2 py-0.5 text-[11px] font-semibold text-[#1A8A9E]">
              2 months free
            </span>
          </button>
        </div>
      </div>

      {/* Stepped 4-Column Pricing Grid (wider, uniform border radius, bottom-aligned) */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-5 lg:items-end">
        {/* 1. Starter Card */}
        <motion.div
          initial={cardInitial}
          animate={showCards ? { opacity: 1, y: selectedCard === "starter" ? -6 : 0 } : cardInitial}
          whileHover={{ y: -6, transition: { duration: 0.2, delay: 0 } }}
          whileTap={{ y: -4, scale: 0.99, transition: { duration: 0.12 } }}
          onClick={() => setSelectedCard((prev) => (prev === "starter" ? null : "starter"))}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={`relative touch-manipulation cursor-pointer bg-white border rounded-[18px] p-6 sm:p-8 flex flex-col justify-between lg:min-h-[435px] transition-[border-color,box-shadow] duration-300 ${
            selectedCard === "starter"
              ? "border-[#0F2B5E]/45 shadow-[0_18px_40px_rgba(10,38,69,0.12)]"
              : "border-[#D5DEEC] hover:border-[#0F2B5E]/35 shadow-[0_6px_24px_rgba(10,38,69,0.03)] hover:shadow-[0_18px_40px_rgba(10,38,69,0.09)]"
          }`}
        >
          <div>
            <h3 className="text-[20px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
              Starter
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#5B6B85]">
              For solo owners.
            </p>

            <div className="mt-5 flex items-baseline gap-1.5">
              <span className="text-[36px] font-bold tracking-[-0.03em] text-[#0F2B5E]">
                ₹0
              </span>
              <span className="text-[13px] text-[#5B6B85]">
                {billingPeriod === "y" ? "/year" : "/month"}
              </span>
            </div>

            <a
              href={appRoute("/register")}
              onClick={onRegisterClick}
              className="pricing-outline-btn mt-5 block w-full rounded-[10px] border border-[#D5DEEC] hover:-translate-y-0.5 py-2.5 text-center text-[13.5px] font-semibold transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              Get Started Free
            </a>

            <div className="my-6 h-[1px] bg-[#D5DEEC]" />

            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B6B85] mb-3.5">
              Starter includes
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#374151]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>50 invoices a month</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>1 user</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Basic reports</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Quotations and credit notes</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Email support</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* 2. Business Card (Recommended, Slowly Moving Black/Metallic Gradient Border) */}
        <motion.div
          initial={cardInitial}
          whileHover={{ y: -6, transition: { duration: 0.2, delay: 0 } }}
          whileTap={{ y: -4, scale: 0.99, transition: { duration: 0.12 } }}
          onClick={() => setSelectedCard((prev) => (prev === "business" ? null : "business"))}
          animate={
            showCards
              ? {
                  opacity: 1,
                  y: selectedCard === "business" ? -6 : 0,
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }
              : {
                  opacity: 0,
                  y: 24,
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }
          }
          transition={{
            opacity: { duration: 0.45, delay: 0.08 },
            y: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
            backgroundPosition: { duration: 6, repeat: Infinity, ease: "linear" },
          }}
          className={`relative z-10 touch-manipulation cursor-pointer rounded-[18px] p-[2px] lg:min-h-[490px] transition-shadow duration-300 ${
            selectedCard === "business"
              ? "shadow-[0_24px_56px_rgba(10,38,69,0.24)]"
              : "shadow-[0_20px_50px_rgba(10,38,69,0.14)] hover:shadow-[0_24px_56px_rgba(10,38,69,0.22)]"
          }`}
          style={{
            backgroundImage:
              "linear-gradient(120deg, #0F2B5E, #5B6B85, #0F2B5E, #B4C4E0, #0F2B5E)",
            backgroundSize: "300% 300%",
          }}
        >
          <div className="h-full w-full rounded-[16px] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[20px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
                  Business
                </h3>
                <span className="inline-flex items-center rounded-full bg-[#1A8A9E] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.05em] text-white">
                  Most popular
                </span>
              </div>

              <p className="mt-1.5 text-[13px] leading-[1.5] text-[#5B6B85]">
                For teams that bill daily.
              </p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-[36px] font-bold tracking-[-0.03em] text-[#0F2B5E]">
                  ₹
                </span>
                <span className="text-[36px] font-bold tracking-[-0.03em] text-[#0F2B5E]">
                  <span className="sr-only">{billingPeriod === "y" ? "4,990" : "499"}</span>
                  <span aria-hidden="true">
                    <NumberFlow
                      value={billingPeriod === "y" ? 4990 : 499}
                      format={{ useGrouping: true }}
                      transformTiming={{ duration: 450, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                    />
                  </span>
                </span>
                <span className="text-[13px] text-[#5B6B85] ml-0.5">
                  {billingPeriod === "y" ? "/year" : "/month"}
                </span>
              </div>

              <a
                href={appRoute("/register")}
                onClick={onRegisterClick}
                style={{
                  color: "#ffffff",
                  background: "#0F2B5E",
                }}
                className="mt-5 block w-full rounded-[10px] py-2.5 text-center text-[13.5px] font-semibold transition-all duration-200 shadow-[0_10px_24px_rgba(10,38,69,0.22)] hover:shadow-[0_14px_30px_rgba(10,38,69,0.34)] hover:bg-[#0A1A33] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Get Started Free
              </a>

              <div className="my-6 h-[1px] bg-[#D5DEEC]" />

              <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B6B85] mb-3.5">
                Business adds
              </div>
              <ul className="space-y-2.5 text-[13px] text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                  <span>Unlimited invoices</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                  <span>GST and e-way bills</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                  <span>E-invoice</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                  <span>Inventory and purchases</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                  <span>5 staff users</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                  <span>Full accounting reports</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* 3. Enterprise Card (Tallest stepped card, uniform radius) */}
        <motion.div
          initial={cardInitial}
          animate={showCards ? { opacity: 1, y: selectedCard === "enterprise" ? -6 : 0 } : cardInitial}
          whileHover={{ y: -6, transition: { duration: 0.2, delay: 0 } }}
          whileTap={{ y: -4, scale: 0.99, transition: { duration: 0.12 } }}
          onClick={() => setSelectedCard((prev) => (prev === "enterprise" ? null : "enterprise"))}
          transition={{ duration: 0.35, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className={`relative touch-manipulation cursor-pointer bg-white border rounded-[18px] p-6 sm:p-8 flex flex-col justify-between lg:min-h-[535px] transition-[border-color,box-shadow] duration-300 ${
            selectedCard === "enterprise"
              ? "border-[#0F2B5E]/45 shadow-[0_18px_40px_rgba(10,38,69,0.12)]"
              : "border-[#D5DEEC] hover:border-[#0F2B5E]/35 shadow-[0_6px_24px_rgba(10,38,69,0.03)] hover:shadow-[0_18px_40px_rgba(10,38,69,0.09)]"
          }`}
        >
          <div>
            <h3 className="text-[20px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
              Enterprise
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#5B6B85]">
              For many businesses.
            </p>

            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-[36px] font-bold tracking-[-0.03em] text-[#0F2B5E]">
                ₹
              </span>
              <span className="text-[36px] font-bold tracking-[-0.03em] text-[#0F2B5E]">
                <span className="sr-only">{billingPeriod === "y" ? "14,990" : "1,499"}</span>
                <span aria-hidden="true">
                  <NumberFlow
                    value={billingPeriod === "y" ? 14990 : 1499}
                    format={{ useGrouping: true }}
                    transformTiming={{ duration: 450, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                  />
                </span>
              </span>
              <span className="text-[13px] text-[#5B6B85] ml-0.5">
                {billingPeriod === "y" ? "/year" : "/month"}
              </span>
            </div>

            <a
              href={appRoute("/register")}
              onClick={onRegisterClick}
              className="pricing-outline-btn mt-5 block w-full rounded-[10px] border border-[#D5DEEC] hover:-translate-y-0.5 py-2.5 text-center text-[13.5px] font-semibold transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              Get Started Free
            </a>

            <div className="my-6 h-[1px] bg-[#D5DEEC]" />

            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B6B85] mb-3.5">
              Enterprise adds
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#374151]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Everything in Business</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Unlimited users</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Multiple businesses</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Online store</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Custom roles and access</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Dedicated manager</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* 4. Custom Card (Tallest stepped card, uniform radius) */}
        <motion.div
          initial={cardInitial}
          animate={showCards ? { opacity: 1, y: selectedCard === "custom" ? -6 : 0 } : cardInitial}
          whileHover={{ y: -6, transition: { duration: 0.2, delay: 0 } }}
          whileTap={{ y: -4, scale: 0.99, transition: { duration: 0.12 } }}
          onClick={() => setSelectedCard((prev) => (prev === "custom" ? null : "custom"))}
          transition={{ duration: 0.35, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className={`relative touch-manipulation cursor-pointer bg-white border rounded-[18px] p-6 sm:p-8 flex flex-col justify-between lg:min-h-[565px] transition-[border-color,box-shadow] duration-300 ${
            selectedCard === "custom"
              ? "border-[#0F2B5E]/45 shadow-[0_18px_40px_rgba(10,38,69,0.12)]"
              : "border-[#D5DEEC] hover:border-[#0F2B5E]/35 shadow-[0_6px_24px_rgba(10,38,69,0.03)] hover:shadow-[0_18px_40px_rgba(10,38,69,0.09)]"
          }`}
        >
          <div>
            <h3 className="text-[20px] font-semibold text-[#0F2B5E] tracking-[-0.02em]">
              Custom
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#5B6B85]">
              Tailored for large organizations.
            </p>

            <div className="mt-5 flex items-baseline gap-1.5">
              <span className="text-[36px] font-bold tracking-[-0.03em] text-[#0F2B5E]">
                Custom
              </span>
              <span className="text-[13px] text-[#5B6B85]">
                pricing
              </span>
            </div>

            <a
              href="/About/contact"
              className="pricing-outline-btn mt-5 block w-full rounded-[10px] border border-[#D5DEEC] hover:-translate-y-0.5 py-2.5 text-center text-[13.5px] font-semibold transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              Talk to Sales
            </a>

            <div className="my-6 h-[1px] bg-[#D5DEEC]" />

            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B6B85] mb-3.5">
              Custom includes
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#374151]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Everything in Enterprise</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Custom ERP &amp; API integrations</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Dedicated cloud &amp; SLA</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Custom workflows &amp; approvals</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>White-label &amp; custom domain</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>24/7 priority phone support</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1A8A9E] shrink-0 mt-0.5" />
                <span>Dedicated onboarding &amp; training</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
