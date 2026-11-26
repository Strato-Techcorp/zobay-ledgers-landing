"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import NumberFlow from "@number-flow/react";
import { useMediaQuery } from "@/hooks/use-media-query";

interface AnimatedPricingCardsProps {
  onRegisterClick?: () => void;
}

export default function AnimatedPricingCards({ onRegisterClick }: AnimatedPricingCardsProps) {
  const [billingPeriod, setBillingPeriod] = useState<"m" | "y">("m");
  const isDesktop = useMediaQuery("(min-width: 860px)");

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
        colors: ["#3b6cf6", "#101114", "#f08a24", "#10b981", "#8b5cf6"],
        ticks: 200,
        gravity: 1.1,
        decay: 0.94,
        shapes: ["circle"],
      });
    }
  };

  return (
    <>
      {/* Toggle Pill */}
      <div className="tg" style={{ marginBottom: 48, position: "relative", zIndex: 50 }}>
        <div>
          <button
            type="button"
            className={billingPeriod === "m" ? "on" : ""}
            aria-pressed={billingPeriod === "m"}
            onClick={(e) => handlePeriodChange("m", e)}
          >
            Monthly
          </button>
          <button
            type="button"
            className={billingPeriod === "y" ? "on" : ""}
            aria-pressed={billingPeriod === "y"}
            onClick={(e) => handlePeriodChange("y", e)}
          >
            Yearly<em>2 months free</em>
          </button>
        </div>
      </div>

      {/* 3 Animated Pricing Cards */}
      <div className="g3" style={{ alignItems: "stretch", perspective: 1000, marginTop: 16 }}>
        {/* 1. Starter Card */}
        <motion.div
          className="pr"
          initial={{ y: 35, opacity: 0 }}
          whileInView={
            isDesktop
              ? { y: 0, opacity: 1, x: 12, scale: 0.97, rotateY: 3 }
              : { y: 0, opacity: 1, x: 0, scale: 1, rotateY: 0 }
          }
          whileHover={{ y: -4, scale: isDesktop ? 0.99 : 1.01 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          style={{ transformOrigin: "right center" }}
        >
          <h3>Starter</h3>
          <div className="sub">For solo owners getting started</div>
          <div className="price" style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
            <span>₹0</span>
            <small>{billingPeriod === "y" ? " /year" : " /month"}</small>
          </div>
          <ul>
            <li>Up to 50 invoices a month</li>
            <li>Quotations and credit notes</li>
            <li>1 user</li>
            <li>Basic reports</li>
            <li>Email support</li>
          </ul>
          <Link
            className="btn lt"
            href="/register"
            onClick={onRegisterClick}
            style={{ width: "100%", textAlign: "center" }}
          >
            Get Started Free
          </Link>
        </motion.div>

        {/* 2. Business Card (Most Popular, Elevated) */}
        <motion.div
          className="pr dk"
          initial={{ y: 35, opacity: 0 }}
          whileInView={
            isDesktop
              ? { y: 0, opacity: 1, scale: 1.03, zIndex: 10 }
              : { y: 0, opacity: 1, scale: 1, zIndex: 1 }
          }
          whileHover={{ y: -4, scale: isDesktop ? 1.045 : 1.02 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.08 }}
          style={{
            boxShadow: "0 20px 48px rgba(16,17,20,0.18)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <span className="tag">Most popular</span>
          <h3>Business</h3>
          <div className="sub" style={{ color: "#9a9da6" }}>
            For growing teams that bill daily
          </div>
          <div className="price" style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
            <span>₹</span>
            <NumberFlow
              value={billingPeriod === "y" ? 4990 : 499}
              format={{ useGrouping: true }}
              transformTiming={{ duration: 450, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}
            />
            <small style={{ color: "#9a9da6" }}>{billingPeriod === "y" ? " /year" : " /month"}</small>
          </div>
          <ul>
            <li>Unlimited invoices</li>
            <li>GST and e-way bills</li>
            <li>Inventory and purchases</li>
            <li>Up to 5 staff users</li>
            <li>Full accounting reports</li>
            <li>Priority support</li>
          </ul>
          <Link
            className="btn lt"
            href="/register"
            onClick={onRegisterClick}
            style={{ width: "100%", textAlign: "center", background: "#fff", color: "#101114" }}
          >
            Get Started Free
          </Link>
        </motion.div>

        {/* 3. Enterprise Card */}
        <motion.div
          className="pr"
          initial={{ y: 35, opacity: 0 }}
          whileInView={
            isDesktop
              ? { y: 0, opacity: 1, x: -12, scale: 0.97, rotateY: -3 }
              : { y: 0, opacity: 1, x: 0, scale: 1, rotateY: 0 }
          }
          whileHover={{ y: -4, scale: isDesktop ? 0.99 : 1.01 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.16 }}
          style={{ transformOrigin: "left center" }}
        >
          <h3>Enterprise</h3>
          <div className="sub">For multi-branch operations</div>
          <div className="price" style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
            <span>₹</span>
            <NumberFlow
              value={billingPeriod === "y" ? 14990 : 1499}
              format={{ useGrouping: true }}
              transformTiming={{ duration: 450, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}
            />
            <small>{billingPeriod === "y" ? " /year" : " /month"}</small>
          </div>
          <ul>
            <li>Everything in Business</li>
            <li>Unlimited staff users</li>
            <li>Multiple businesses</li>
            <li>Online store</li>
            <li>Custom roles and access</li>
            <li>Dedicated manager</li>
          </ul>
          <Link
            className="btn lt"
            href="/register"
            onClick={onRegisterClick}
            style={{ width: "100%", textAlign: "center" }}
          >
            Get Started Free
          </Link>
        </motion.div>
      </div>
    </>
  );
}
