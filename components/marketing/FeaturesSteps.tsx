"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock } from "lucide-react";

const FULL_PHONE = "+91 98765 43210";
const OTP_DIGITS = ["4", "8", "2", "1", "9", "7"];
const FULL_BIZ = "Sharma Traders";
const FULL_GSTIN = "27ABCDE1234F1Z5";

export default function FeaturesSteps() {
  // Cycle tick from 0..1000ms*10s to drive live auto-filling across all 3 steps
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((prev) => (prev + 1) % 95);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // --- Step 1 timing (ticks 0..28) ---
  const phoneChars = Math.min(FULL_PHONE.length, Math.max(0, Math.floor((tick - 1) * 1.4)));
  const typedPhone = FULL_PHONE.slice(0, phoneChars);
  const otpCount = tick < 13 ? 0 : Math.min(6, Math.floor((tick - 13) / 1.5) + 1);
  const step1Done = tick >= 24;

  // --- Step 2 timing (ticks 26..56) ---
  const bizChars = tick < 26 ? 0 : Math.min(FULL_BIZ.length, Math.floor((tick - 26) * 1.5));
  const typedBiz = FULL_BIZ.slice(0, bizChars);
  const gstChars = tick < 36 ? 0 : Math.min(FULL_GSTIN.length, Math.floor((tick - 36) * 1.6));
  const typedGst = FULL_GSTIN.slice(0, gstChars);
  const productsCount = tick < 46 ? 0 : Math.min(24, Math.floor((tick - 46) * 3.5));
  const step2Done = tick >= 54;

  // --- Step 3 timing (ticks 55..94) ---
  const invLine1 = tick >= 56;
  const invLine2 = tick >= 61;
  const invLine3 = tick >= 66;
  const invTotal = tick >= 71;
  const invProgress = tick < 56 ? 0 : Math.min(100, Math.round(((tick - 56) / 18) * 100));
  const step3Done = tick >= 76;

  const stepStates = [
    {
      step: "Step 1",
      done: step1Done,
      active: !step1Done,
      title: "Sign up with your mobile",
      description: "Enter your number and a one-time code. No password needed.",
      duration: "About 1 minute",
      backdrop: "linear-gradient(135deg, #d7e0d6 0%, #c6d2c5 100%)",
    },
    {
      step: "Step 2",
      done: step2Done,
      active: step1Done && !step2Done,
      title: "Add your business",
      description: "Enter your business and GST details, then add your products or import them.",
      duration: "About 2 minutes",
      backdrop: "linear-gradient(135deg, #d5dce6 0%, #c2cbd8 100%)",
    },
    {
      step: "Step 3",
      done: step3Done,
      active: step2Done && !step3Done,
      title: "Create your first invoice",
      description: "Pick a customer, add items and share the invoice by WhatsApp or email.",
      duration: "About 1 minute",
      backdrop: "linear-gradient(135deg, #e3d8ca 0%, #d4c5b3 100%)",
    },
  ];

  return (
    <div className="w-full rounded-[24px] border border-[#e6e6ec] bg-white shadow-[0_8px_30px_rgba(16,17,20,0.04)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e6e6ec]">
        {stepStates.map((card, idx) => (
          <div
            key={card.step}
            className="flex flex-col p-5 sm:p-6 bg-white transition-colors duration-300 hover:bg-[#fafbfc]"
          >
            {/* Fixed-height Visual Stage */}
            <div
              className="relative h-[265px] w-full rounded-[16px] p-4 sm:p-5 flex items-center justify-center overflow-hidden"
              style={{ background: card.backdrop }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.65), transparent 60%)",
                }}
              />

              {/* Step 1 Mockup: Auto-filling Mobile & OTP */}
              {idx === 0 && (
                <div className="relative z-10 w-full max-w-[300px] rounded-[14px] border border-[#e6e6ec] bg-white p-4 shadow-[0_12px_32px_rgba(16,17,20,0.09)] flex flex-col justify-between h-[204px]">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[13px] font-semibold text-[#101114] tracking-tight">
                        Log in with your mobile
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                          otpCount > 0
                            ? "bg-[#e6f5ec] text-[#15803d]"
                            : "bg-[#f3f4f6] text-[#6b7280]"
                        }`}
                      >
                        {otpCount > 0 ? "OTP sent" : "Ready"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-[10px] border border-[#e6e6ec] bg-[#fafbfc] px-3 py-2 mb-3.5 h-[36px]">
                      <span className="text-[12px] font-medium text-[#101114] tabular-nums">
                        {typedPhone || (
                          <span className="text-[#9ca3af]">+91 00000 00000</span>
                        )}
                        {!step1Done && phoneChars < FULL_PHONE.length && (
                          <span className="inline-block w-[1.5px] h-3.5 bg-[#3b6cf6] ml-0.5 align-middle animate-pulse" />
                        )}
                      </span>
                      <span
                        className={`rounded-[6px] px-2 py-0.5 text-[10px] font-semibold transition-all ${
                          phoneChars >= FULL_PHONE.length
                            ? "bg-[#3b6cf6] text-white"
                            : "bg-[#eef2ff] text-[#3b6cf6]"
                        }`}
                      >
                        Send OTP
                      </span>
                    </div>

                    <div className="grid grid-cols-6 gap-1.5">
                      {OTP_DIGITS.map((digit, dIdx) => {
                        const filled = dIdx < otpCount;
                        return (
                          <div
                            key={dIdx}
                            className={`h-9 rounded-[8px] border flex items-center justify-center text-[13px] font-bold transition-all duration-200 ${
                              filled
                                ? "border-[#101114] bg-white text-[#101114] shadow-[0_1px_2px_rgba(0,0,0,0.05)] scale-100"
                                : "border-[#e6e6ec] bg-[#fafbfc] text-transparent scale-95"
                            }`}
                          >
                            {filled ? digit : ""}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div
                    className={`mt-3 w-full rounded-[8px] py-1.5 text-center text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 ${
                      step1Done
                        ? "bg-[#101114] text-white"
                        : "bg-[#f3f4f6] text-[#6b7280]"
                    }`}
                  >
                    {step1Done && <Check className="w-3 h-3" />}
                    {step1Done ? "Verified" : "Enter OTP..."}
                  </div>
                </div>
              )}

              {/* Step 2 Mockup: Auto-filling Business Details */}
              {idx === 1 && (
                <div className="relative z-10 w-full max-w-[300px] rounded-[14px] border border-[#e6e6ec] bg-white p-4 shadow-[0_12px_32px_rgba(16,17,20,0.09)] flex flex-col justify-between h-[204px]">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[13px] font-semibold text-[#101114] tracking-tight">
                        Set up your business
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                          step2Done
                            ? "bg-[#e6f5ec] text-[#15803d]"
                            : "bg-[#eef2ff] text-[#3b6cf6]"
                        }`}
                      >
                        {step2Done ? "Ready" : "Filling..."}
                      </span>
                    </div>

                    <div className="divide-y divide-[#f0f1f5] text-[12px]">
                      <div className="flex items-center justify-between py-2">
                        <span className="text-[#6b7280]">Business name</span>
                        <span className="font-semibold text-[#101114]">
                          {typedBiz || <span className="text-[#cbd5e1]">—</span>}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2">
                        <span className="text-[#6b7280]">GSTIN</span>
                        <span className="font-semibold text-[#101114] tabular-nums text-[11px]">
                          {typedGst || <span className="text-[#cbd5e1]">—</span>}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2">
                        <span className="text-[#6b7280]">Products added</span>
                        <span className="font-semibold text-[#101114] tabular-nums">
                          {productsCount > 0 ? productsCount : "0"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`mt-2 w-full rounded-[8px] py-1.5 text-center text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 ${
                      step2Done
                        ? "bg-[#101114] text-white"
                        : "bg-[#f3f4f6] text-[#6b7280]"
                    }`}
                  >
                    {step2Done && <Check className="w-3 h-3" />}
                    {step2Done ? "Business saved" : "Setting up profile..."}
                  </div>
                </div>
              )}

              {/* Step 3 Mockup: Auto-filling First Invoice */}
              {idx === 2 && (
                <div className="relative z-10 w-full max-w-[300px] rounded-[14px] border border-[#e6e6ec] bg-white p-4 shadow-[0_12px_32px_rgba(16,17,20,0.09)] flex flex-col justify-between h-[204px]">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[13px] font-semibold text-[#101114] tracking-tight">
                        Invoice #INV-1042
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                          step3Done
                            ? "bg-[#e6f5ec] text-[#15803d]"
                            : "bg-[#f3f4f6] text-[#6b7280]"
                        }`}
                      >
                        {step3Done ? "Paid" : "Draft"}
                      </span>
                    </div>

                    <div className="divide-y divide-[#f0f1f5] text-[11.5px]">
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-[#6b7280]">Cotton shirts × 20</span>
                        <span
                          className={`font-semibold tabular-nums transition-opacity duration-200 ${
                            invLine1 ? "opacity-100 text-[#101114]" : "opacity-25 text-[#9ca3af]"
                          }`}
                        >
                          {invLine1 ? "₹12,000" : "—"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-[#6b7280]">Denim × 10</span>
                        <span
                          className={`font-semibold tabular-nums transition-opacity duration-200 ${
                            invLine2 ? "opacity-100 text-[#101114]" : "opacity-25 text-[#9ca3af]"
                          }`}
                        >
                          {invLine2 ? "₹9,500" : "—"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-[#6b7280]">GST 12%</span>
                        <span
                          className={`font-semibold tabular-nums transition-opacity duration-200 ${
                            invLine3 ? "opacity-100 text-[#101114]" : "opacity-25 text-[#9ca3af]"
                          }`}
                        >
                          {invLine3 ? "₹2,580" : "—"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="font-semibold text-[#101114]">Total</span>
                        <span
                          className={`font-bold tabular-nums transition-opacity duration-200 ${
                            invTotal ? "opacity-100 text-[#101114]" : "opacity-25 text-[#9ca3af]"
                          }`}
                        >
                          {invTotal ? "₹24,080" : "₹0"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress / Share button */}
                  <div className="mt-1.5">
                    {!step3Done ? (
                      <div className="w-full h-[28px] rounded-[8px] bg-[#f3f4f6] overflow-hidden relative flex items-center justify-center">
                        <div
                          className="absolute left-0 top-0 bottom-0 bg-[#101114]/10 transition-all duration-150"
                          style={{ width: `${invProgress}%` }}
                        />
                        <span className="relative z-10 text-[11px] font-semibold text-[#6b7280]">
                          Preparing invoice {invProgress}%
                        </span>
                      </div>
                    ) : (
                      <div className="w-full h-[28px] rounded-[8px] bg-[#101114] text-white text-[11px] font-semibold flex items-center justify-center gap-1.5">
                        <Check className="w-3 h-3" />
                        Shared via WhatsApp →
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Step Connector Row */}
            <div className="mt-5 mb-3 flex items-center gap-2.5">
              <AnimatePresence mode="wait">
                {card.done ? (
                  <motion.span
                    key="done"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] bg-[#101114] text-white shadow-xs"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="pending"
                    initial={{ scale: 0.85, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] border border-[#d1d5db] bg-white text-[11px] font-semibold text-[#101114]"
                  >
                    {idx + 1}
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="text-[12px] font-medium text-[#6b7280] shrink-0">
                {card.done ? "Done" : card.active ? "In progress" : card.step}
              </span>
              <div className="h-[1px] flex-1 bg-[#e6e6ec]" />
            </div>

            {/* Card Text */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-[17px] font-semibold text-[#101114] tracking-[-0.02em] mb-1.5">
                  {card.title}
                </h3>
                <p className="text-[13.5px] leading-[1.55] text-[#6b7280]">
                  {card.description}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-[12px] text-[#8a8d95]">
                <Clock className="h-3.5 w-3.5" />
                <span>{card.duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
