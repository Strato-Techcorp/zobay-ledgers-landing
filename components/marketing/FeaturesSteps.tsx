"use client";

import React, { useEffect, useState } from "react";
import { Check, Clock, Send } from "lucide-react";
import ZobayLogo from "./ZobayLogo";

const FULL_PHONE = "+91 98765 43210";
const OTP_DIGITS = ["4", "8", "2", "1", "9", "7"];
const FULL_BIZ = "Sharma Traders";
const FULL_GSTIN = "27ABCDE1234F1Z5";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function StatusBar({ time }: { time: string }) {
  return (
    <div className="fst-sbar">
      {time}
      <span className="fst-si">
        <svg viewBox="0 0 16 12" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="7" rx="1" />
          <rect x="9" y="2" width="3" height="10" rx="1" />
        </svg>
        <svg viewBox="0 0 24 12" aria-hidden="true">
          <rect x=".5" y=".5" width="20" height="11" rx="3" fill="none" stroke="currentColor" />
          <rect x="2.5" y="2.5" width="14" height="7" rx="1.5" />
        </svg>
      </span>
    </div>
  );
}

export default function FeaturesSteps() {
  // Same 100ms tick cycle (0..94) as the previous design, paused when offscreen
  const [tick, setTick] = useState(0);
  const [inView, setInView] = useState(false);
  const wrapRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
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
    if (!inView) return;
    const interval = setInterval(() => {
      if (!document.hidden) {
        setTick((prev) => (prev + 1) % 95);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [inView]);

  // --- Step 1 timing (ticks 0..28) ---
  const phoneChars = Math.min(FULL_PHONE.length, Math.max(0, Math.floor((tick - 1) * 1.4)));
  const typedPhone = FULL_PHONE.slice(0, phoneChars);
  const otpCount = tick < 13 ? 0 : Math.min(6, Math.floor((tick - 13) / 1.5) + 1);
  const otpSent = otpCount > 0 || tick >= 12;
  const step1Done = tick >= 24;
  const step1Active = !step1Done;
  const step1Line = step1Done ? 100 : Math.min(100, Math.round((tick / 24) * 100));

  // --- Step 2 timing (ticks 26..56) ---
  const bizChars = tick < 26 ? 0 : Math.min(FULL_BIZ.length, Math.floor((tick - 26) * 1.5));
  const typedBiz = FULL_BIZ.slice(0, bizChars);
  const gstChars = tick < 36 ? 0 : Math.min(FULL_GSTIN.length, Math.floor((tick - 36) * 1.6));
  const typedGst = FULL_GSTIN.slice(0, gstChars);
  const productsCount = tick < 46 ? 0 : Math.min(24, Math.floor((tick - 46) * 3.5));
  const profileProgress = tick < 26 ? 0 : Math.min(100, Math.round(((tick - 26) / 28) * 100));
  const step2Done = tick >= 54;
  const step2Active = step1Done && !step2Done;
  const step2Line = step2Done ? 100 : tick < 26 ? 0 : Math.min(100, Math.round(((tick - 26) / 28) * 100));

  // --- Step 3 timing (ticks 55..94) ---
  const invLine1 = tick >= 56;
  const invLine2 = tick >= 61;
  const invLine3 = tick >= 66;
  const invProgress = tick < 56 ? 0 : Math.min(100, Math.round(((tick - 56) / 18) * 100));
  const step3Done = tick >= 76;
  const step3Active = step2Done && !step3Done;
  const step3Line = step3Done ? 100 : tick < 55 ? 0 : Math.min(100, Math.round(((tick - 55) / 21) * 100));
  const invTotalValue = (invLine1 ? 8000 : 0) + (invLine2 ? 9500 : 0) + (invLine3 ? 2100 : 0);

  const stepClass = (active: boolean, done: boolean) =>
    `fst-step${active ? " active" : ""}${done ? " done" : ""}`;

  const stepStateText = (idx: number, active: boolean, done: boolean) =>
    done ? "Done" : active ? "In progress" : `Step ${idx + 1}`;

  return (
    <div ref={wrapRef} className="fst-wrap">
      <div className="fst-board">
        {/* STEP 1 */}
        <button
          className={stepClass(step1Active, step1Done)}
          type="button"
          onClick={() => setTick(0)}
          aria-label="Play step 1: Enter your mobile"
        >
          <div className="fst-panel p1">
            <div className="fst-phone" aria-hidden="true">
              <div className="fst-screen">
                <div className="fst-notch" />
                <StatusBar time="9:41" />
                <div className="fst-appbar">
                  <span className="fst-logo">
                    <ZobayLogo variant="light" size="sm" />
                  </span>
                  <span className={`fst-chip${step1Done ? " green" : otpSent ? " teal" : ""}`}>
                    {step1Done ? "Signed in" : otpSent ? "OTP sent" : "Sign in"}
                  </span>
                </div>
                <div className="fst-body">
                  <div className="fst-title">Log in with your mobile</div>
                  <div className="fst-sub">We&apos;ll text you a one-time code</div>
                  <div className={`fst-input${step1Active && !otpSent ? " focus" : ""}`}>
                    <span
                      className={step1Active && phoneChars < FULL_PHONE.length ? "fst-caret" : ""}
                      style={{ color: typedPhone ? undefined : "#93A3B5" }}
                    >
                      {typedPhone || "Mobile number"}
                    </span>
                    <span className={`fst-mini${otpSent ? " done" : ""}`}>
                      {otpSent ? "Sent" : "Send OTP"}
                    </span>
                  </div>
                  <div className="fst-lbl">Enter 6-digit OTP</div>
                  <div className="fst-otp">
                    {OTP_DIGITS.map((digit, i) => {
                      const filled = i < otpCount;
                      const current = otpSent && i === otpCount && !step1Done;
                      return (
                        <span
                          key={i}
                          className={filled ? "on" : current ? "cur" : ""}
                        >
                          {filled ? digit : ""}
                        </span>
                      );
                    })}
                  </div>
                  <div className={`fst-btn${step1Done ? " ok" : otpCount === 6 ? " ready" : ""}`}>
                    {step1Done ? (
                      <>
                        <Check size={12} strokeWidth={3} />
                        Verified
                      </>
                    ) : (
                      "Verify"
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="fst-meta">
            <span className="fst-badge">
              <b>1</b>
              <Check size={13} strokeWidth={3} />
            </span>
            <span className="fst-state">{stepStateText(0, step1Active, step1Done)}</span>
            <span className="fst-line">
              <i style={{ width: `${step1Line}%` }} />
            </span>
          </div>
          <h3>Enter your mobile.</h3>
          <p>One OTP. No password.</p>
          <span className="fst-time">
            <Clock size={14} strokeWidth={2} aria-hidden="true" />
            About 1 minute
          </span>
        </button>

        {/* STEP 2 */}
        <button
          className={stepClass(step2Active, step2Done)}
          type="button"
          onClick={() => setTick(26)}
          aria-label="Play step 2: Add your business"
        >
          <div className="fst-panel p2">
            <div className="fst-phone" aria-hidden="true">
              <div className="fst-screen">
                <div className="fst-notch" />
                <StatusBar time="9:42" />
                <div className="fst-appbar">
                  <span className="fst-logo">
                    <ZobayLogo variant="light" size="sm" />
                  </span>
                  <span className={`fst-chip${step2Done ? " green" : step2Active ? " teal" : ""}`}>
                    {step2Done ? "Done" : step2Active ? "Filling…" : "Setup"}
                  </span>
                </div>
                <div className="fst-body">
                  <div className="fst-title">Set up your business</div>
                  <div className="fst-rows">
                    <div className="fst-row">
                      <span>Business name</span>
                      <b className={step2Active && bizChars < FULL_BIZ.length ? "fst-caret" : ""}>
                        {typedBiz || "—"}
                      </b>
                    </div>
                    <div className="fst-row">
                      <span>GSTIN</span>
                      <b className={step2Active && bizChars === FULL_BIZ.length && gstChars < FULL_GSTIN.length ? "fst-caret" : ""}>
                        {typedGst || "—"}
                      </b>
                    </div>
                    <div className="fst-row">
                      <span>Products added</span>
                      <b>{productsCount}</b>
                    </div>
                  </div>
                  <div className={`fst-file${tick >= 44 ? " show" : ""}`}>
                    <em>XLS</em>
                    <span>
                      <b>products.xlsx</b>
                      <small>{productsCount >= 24 ? "24 products imported" : "Importing…"}</small>
                    </span>
                  </div>
                  <div className={`fst-bar${step2Done ? " full" : ""}`}>
                    <i style={{ width: `${profileProgress}%` }} />
                    <span>{step2Done ? "✓ Profile ready" : `Setting up profile… ${profileProgress}%`}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="fst-meta">
            <span className="fst-badge">
              <b>2</b>
              <Check size={13} strokeWidth={3} />
            </span>
            <span className="fst-state">{stepStateText(1, step2Active, step2Done)}</span>
            <span className="fst-line">
              <i style={{ width: `${step2Line}%` }} />
            </span>
          </div>
          <h3>Add your business.</h3>
          <p>GSTIN and products. Import if you have a list.</p>
          <span className="fst-time">
            <Clock size={14} strokeWidth={2} aria-hidden="true" />
            About 2 minutes
          </span>
        </button>

        {/* STEP 3 */}
        <button
          className={stepClass(step3Active, step3Done)}
          type="button"
          onClick={() => setTick(55)}
          aria-label="Play step 3: Send your first invoice"
        >
          <div className="fst-panel p3">
            <div className="fst-phone" aria-hidden="true">
              <div className="fst-screen">
                <div className="fst-notch" />
                <StatusBar time="9:44" />
                <div className="fst-appbar">
                  <span className="fst-logo">
                    <ZobayLogo variant="light" size="sm" />
                  </span>
                  <span className={`fst-chip${step3Done ? " green" : invProgress >= 100 ? " teal" : ""}`}>
                    {step3Done ? "Sent" : invProgress >= 100 ? "Ready" : "Draft"}
                  </span>
                </div>
                <div className="fst-body">
                  <div>
                    <div className="fst-title">Invoice #INV-1042</div>
                    <div className="fst-sub" style={{ marginTop: "2px" }}>
                      Billed to Gupta Textiles
                    </div>
                  </div>
                  <div className="fst-rows">
                    <div className={`fst-row${invLine1 ? "" : " dim"}`}>
                      <span>Cotton shirts × 20</span>
                      <b>{invLine1 ? inr(8000) : "—"}</b>
                    </div>
                    <div className={`fst-row${invLine2 ? "" : " dim"}`}>
                      <span>Denim × 10</span>
                      <b>{invLine2 ? inr(9500) : "—"}</b>
                    </div>
                    <div className={`fst-row${invLine3 ? "" : " dim"}`}>
                      <span>GST 12%</span>
                      <b>{invLine3 ? inr(2100) : "—"}</b>
                    </div>
                    <div className="fst-row total">
                      <span>Total</span>
                      <b>{inr(invTotalValue)}</b>
                    </div>
                  </div>
                  <div className={`fst-bar${invProgress >= 100 ? " full" : ""}`}>
                    <i style={{ width: `${invProgress}%` }} />
                    <span>
                      {invProgress >= 100 ? "✓ Invoice ready" : `Preparing invoice ${invProgress}%`}
                    </span>
                  </div>
                  <div className={`fst-btn${invProgress >= 100 ? " wa" : ""}`}>
                    <Send size={12} strokeWidth={2.4} />
                    Send on WhatsApp
                  </div>
                </div>
                <div className={`fst-toast${step3Done ? " show" : ""}`}>
                  <em>
                    <Check size={12} strokeWidth={2.8} />
                  </em>
                  <span>
                    <b>Invoice sent</b>
                    Gupta Textiles · ₹19,600
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="fst-meta">
            <span className="fst-badge">
              <b>3</b>
              <Check size={13} strokeWidth={3} />
            </span>
            <span className="fst-state">{stepStateText(2, step3Active, step3Done)}</span>
            <span className="fst-line">
              <i style={{ width: `${step3Line}%` }} />
            </span>
          </div>
          <h3>Send your first invoice.</h3>
          <p>WhatsApp or email. Done.</p>
          <span className="fst-time">
            <Clock size={14} strokeWidth={2} aria-hidden="true" />
            About 1 minute
          </span>
        </button>
      </div>
    </div>
  );
}
