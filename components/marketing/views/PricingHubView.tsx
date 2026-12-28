"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import AnimatedPricingCards from "../AnimatedPricingCards";
import PageInteractiveHero from "../PageInteractiveHero";

const TerracottaCtaBanner = dynamic(() => import("../TerracottaCtaBanner"));
import { appRoute } from "@/lib/appUrl";

interface PricingHubViewProps {
  onNavigate: (page: string, sec?: string) => void;
}

export default function PricingHubView({ onNavigate }: PricingHubViewProps) {
  const router = useRouter();
  return (
    <div className="pricing-hub-view">
      <PageInteractiveHero
        pill="Pricing"
        title="Clear plans. Zero hidden complexity."
        description="Begin free or try Business and Enterprise free for 14 days—no credit card required."
        primaryBtnText="Get Started Free"
        secondaryBtnText="Talk to Sales"
        secondaryBtnHref="/About/contact"
      />
      <section className="sec bg-gradient-to-b from-white via-[#F5F8FC] to-[#E6F0F4]">
        <AnimatedPricingCards onRegisterClick={() => { window.location.href = appRoute("/register"); }} />
      </section><section className="sec container-x"><div className="ch"><span className="pill"><i></i>Compare plans</span><h2>Find your fit in ten seconds.</h2><p className="md:hidden text-xs text-[#5B6B85] mt-2">Swipe horizontally to view all 4 plans →</p></div><div className="cd relative" style={{"padding":"10px 14px","overflowX":"auto","WebkitOverflowScrolling":"touch"}}><table style={{"minWidth":"520px"}}><tbody><tr><th>Features</th><th>Starter</th><th>Business</th><th>Enterprise</th><th>Custom</th></tr><tr><td>Invoices per month</td><td>50</td><td>Unlimited</td><td>Unlimited</td><td>Unlimited</td></tr><tr><td>Staff users</td><td>1</td><td>5</td><td>Unlimited</td><td>Unlimited</td></tr><tr><td>GST &amp; compliance</td><td>–</td><td>✓</td><td>✓</td><td>✓</td></tr><tr><td>E-way bills</td><td>–</td><td>✓</td><td>✓</td><td>✓</td></tr><tr><td>E-invoicing</td><td>–</td><td>✓</td><td>✓</td><td>✓</td></tr><tr><td>Inventory &amp; purchases</td><td>–</td><td>✓</td><td>✓</td><td>✓</td></tr><tr><td>Accounting reports</td><td>Basic</td><td>Full</td><td>Full</td><td>Custom</td></tr><tr><td>Online store</td><td>–</td><td>–</td><td>✓</td><td>✓</td></tr><tr><td>Multiple businesses</td><td>–</td><td>–</td><td>✓</td><td>✓</td></tr><tr><td>Custom ERP &amp; API integrations</td><td>–</td><td>–</td><td>–</td><td>✓</td></tr><tr><td>Support</td><td>Email</td><td>Priority</td><td>Dedicated</td><td>24/7 Priority</td></tr></tbody></table></div></section><section className="sec container-x"><div className="ch"><span className="pill"><i></i>All plans include</span><h2>Every plan includes the basics.</h2></div><div className="g3"><div className="cd h"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg></span><h3>Secure by default</h3><p>Encryption and daily backups.</p></div><div className="cd h"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg></span><h3>GST-ready invoices</h3><p>Right tax split every time.</p></div><div className="cd h"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg></span><h3>Works on any device</h3><p>Phone, tablet, computer.</p></div><div className="cd h"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8"/></svg></span><h3>Free updates</h3><p>New features arrive at no extra cost.</p></div><div className="cd h"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 010 7"/></svg></span><h3>Easy onboarding</h3><p>Sign up with your mobile and start billing.</p></div><div className="cd h"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6"/></svg></span><h3>Cancel anytime</h3><p>No lock-in contracts.</p></div></div></section><section className="sec container-x"><div className="faq"><div><span className="pill"><i></i>FAQ</span><h2>Pricing questions.</h2><p>Quick answers about plans and billing.</p><a className="btn dk sm" href="/About/contact">Contact Support</a></div><div><details><summary><span>01</span>Is there a free trial?</summary><p>Yes. 14 days on paid plans.</p></details><details><summary><span>02</span>Can I change plans?</summary><p>Yes. Anytime.</p></details><details><summary><span>03</span>Do prices include GST?</summary><p>No. Prices exclude GST.</p></details><details><summary><span>04</span>Can I cancel anytime?</summary><p>Yes. See the Refund Policy.</p></details></div></div></section><TerracottaCtaBanner heading="Start free today." subHeading="14-day trial. No card." description="Join owners across India billing with Zobay Ledgers." onNavigate={onNavigate} />
    </div>
  );
}
