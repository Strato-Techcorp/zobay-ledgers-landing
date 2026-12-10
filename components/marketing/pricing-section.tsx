"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { appRoute } from "@/lib/appUrl";

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  const plans = [
    { name: "Starter", price: "₹0", sub: "Free forever for solo shops", features: ["Up to 50 GST invoices/month", "Basic stock tracking", "Email support"], cta: "Start Free", ctaVariant: "outline", popular: false },
    { name: "Professional", price: billingCycle === "monthly" ? "₹799" : "₹639", sub: "Growing businesses & teams", features: ["Unlimited GST invoices", "Inventory valuation & low stock alerts", "Automated WhatsApp reminders", "Up to 5 staff accounts", "GSTR-1 & GSTR-3B export"], cta: "Start 14-Day Free Trial", ctaVariant: "primary", popular: true },
    { name: "Enterprise", price: billingCycle === "monthly" ? "₹1,499" : "₹1,199", sub: "Multi-branch enterprises", features: ["Unlimited staff & permissions", "Multi-warehouse stock sync", "Dedicated account manager", "Custom API & ERP integrations"], cta: "Contact Sales", ctaVariant: "outline", popular: false },
  ];

  return (
    <section id="pricing" className="w-full bg-white py-[84px]">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0">
        <div className="text-center space-y-3 mb-[10px]">
          <div className="inline-flex items-center gap-[7px] rounded-full border border-[#D5DEEC] bg-white px-3 py-[5px] font-[--font-inter] text-[10px] text-[#2a2c33]">
            <span className="h-2 w-2 rounded-full bg-[#0F2B5E] block" />
            <span>Pricing</span>
          </div>
          <h2 className="font-[--font-inter] text-[30px] font-medium leading-[1.15] tracking-[-0.03em] text-[#0F2B5E]">Simple Pricing for Every Business</h2>
          <p className="font-[--font-inter] text-[12px] leading-[1.55] text-[#5B6B85] max-w-[420px] mx-auto">Transparent pricing with zero hidden fees. Upgrade or cancel anytime.</p>
          <div className="pt-[2px] inline-flex items-center p-[1px] rounded-full bg-[#E6F0F4] border border-[#D5DEEC]">
            <button type="button" onClick={() => setBillingCycle("monthly")} className={`px-4 py-[10px] text-[10px] font-semibold rounded-full transition-all cursor-pointer ${billingCycle === "monthly" ? "bg-[#0F2B5E] text-white shadow-xs" : "text-[#5B6B85] hover:text-[#0F2B5E]"}`}>Monthly</button>
            <button type="button" onClick={() => setBillingCycle("annual")} className={`px-4 py-[10px] text-[10px] font-semibold rounded-full transition-all cursor-pointer ${billingCycle === "annual" ? "bg-[#0F2B5E] text-white shadow-xs" : "text-[#5B6B85] hover:text-[#0F2B5E]"}`}>Annual (Save 20%)</button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] items-stretch">
          {plans.map((plan, i) => (
            <div key={i} className={`rounded-[22px] border border-[#D5DEEC] p-[24px] flex flex-col justify-between shadow-xs ${plan.popular ? "bg-[#0F2B5E] text-white border-transparent scale-[1.02] shadow-lg" : "bg-[#E6F0F4] text-[#0F2B5E]"}`}>
              <div className="space-y-4">
                <div>
                  <span className={`text-xs font-bold uppercase tracking-wider ${plan.popular ? "text-[#B4C4E0]" : "text-[#5B6B85]"}`}>{plan.name}</span>
                  <div className={`text-[34px] font-extrabold ${plan.popular ? "text-white" : "text-[#0F2B5E]"} font-mono mt-[1px]`}>{plan.price}<span className="text-xs font-normal text-[#5B6B85]"> /month</span></div>
                  <p className={`text-xs ${plan.popular ? "text-[#5B6B85]" : "text-[#5B6B85]"} mt-[1px]`}>{plan.sub}</p>
                </div>
                {plan.popular && <div className="text-[9px] font-semibold text-[#1A8A9E] bg-[#E6F0F4]/20 px-[10px] py-[2px] rounded-full inline-block w-fit mb-[4px]">Most Popular</div>}
                <div className="space-y-[2px] pt-[4px] border-t border-[#D5DEEC]">
                  {plan.features.map((f, j) => (
                    <div key={j} className={`flex items-center gap-2 text-xs ${plan.popular ? "text-white" : "text-[#5B6B85]"}`}>
                      <Check size={14} className={`shrink-0 ${plan.popular ? "text-[#B4C4E0]" : "text-[#1A8A9E]"}`} /><span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-[24px]"><a href={appRoute("/register")} className={`w-full py-[10px] rounded-full text-[10px] font-bold transition-colors flex items-center justify-center ${plan.ctaVariant === "primary" ? "bg-white text-[#0F2B5E] hover:bg-[#D5DEEC]" : plan.popular ? "bg-white text-[#0F2B5E] border border-[#1A8A9E] hover:bg-[#E6F0F4]" : "border border-[#D5DEEC] text-[#5B6B85] hover:bg-[#D5DEEC]"} cursor-pointer shadow-xs`}>{plan.cta}</a></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}