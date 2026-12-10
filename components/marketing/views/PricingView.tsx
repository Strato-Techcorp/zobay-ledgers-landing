"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";
import AnimatedPricingCards from "../AnimatedPricingCards";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function PricingView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero hero-wide" style={{ backgroundImage: 'url("/images/hero/hero-banner.jpg")' }}>
        <span className="pill"><i></i>Pricing</span>
        <h1>Clear plans. Zero hidden complexity.</h1>
        <p>Begin free or try Business and Enterprise free for 14 days—no credit card required.</p>
        <div className="cta">
          <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
          <button className="btn lt" onClick={() => onNavigate("Contact")}>Talk to Sales</button>
        </div>
      </section>

      <section className="sec w" style={{ paddingTop: 30 }}>
        <div className="bg-gradient-to-b from-[#F5F8FC] via-[#F5F8FC] to-[#E6F0F4]">
          <AnimatedPricingCards />
        </div>
      </section>

      <section className="sec w">
        <div className="ch">
          <span className="pill"><i></i>Compare Plans</span>
          <h2>Find the Right Fit</h2>
        </div>
        <div className="cd" style={{ padding: "10px 14px", overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Features</th>
                <th>Starter</th>
                <th>Business</th>
                <th>Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Invoices per month</td><td>50</td><td>Unlimited</td><td>Unlimited</td></tr>
              <tr><td>Staff users</td><td>1</td><td>5</td><td>Unlimited</td></tr>
              <tr><td>GST &amp; e-way bills</td><td>–</td><td>✓</td><td>✓</td></tr>
              <tr><td>Inventory &amp; purchases</td><td>–</td><td>✓</td><td>✓</td></tr>
              <tr><td>Accounting reports</td><td>Basic</td><td>Full</td><td>Full</td></tr>
              <tr><td>Online store</td><td>–</td><td>–</td><td>✓</td></tr>
              <tr><td>Multiple businesses</td><td>–</td><td>–</td><td>✓</td></tr>
              <tr><td>Support</td><td>Email</td><td>Priority</td><td>Dedicated</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec w">
        <div className="ch">
          <span className="pill"><i></i>All Plans Include</span>
          <h2>The Basics, Always</h2>
        </div>
        <div className="g3">
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>
            </span>
            <h3>Secure by default</h3>
            <p>Encryption and daily backups on every plan.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>
            </span>
            <h3>GST-ready invoices</h3>
            <p>The right tax split on every document.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>
            </span>
            <h3>Works on any device</h3>
            <p>Phone, tablet or computer.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8"/></svg>
            </span>
            <h3>Free updates</h3>
            <p>New features arrive at no extra cost.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 010 7"/></svg>
            </span>
            <h3>Easy onboarding</h3>
            <p>Sign up with your mobile and start billing.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6"/></svg>
            </span>
            <h3>Cancel anytime</h3>
            <p>No lock-in contracts.</p>
          </div>
        </div>
      </section>

      <section className="sec w">
        <div className="faq">
          <div>
            <span className="pill"><i></i>FAQ</span>
            <h2>Pricing Questions</h2>
            <p>Quick answers about plans and billing.</p>
            <button className="btn dk sm" onClick={() => onNavigate("Contact")}>Contact Support</button>
          </div>
          <div>
            <details>
              <summary><span>01</span>Is there a free trial?</summary>
              <p>Yes, 14 days on every paid plan.</p>
            </details>
            <details>
              <summary><span>02</span>Can I change plans later?</summary>
              <p>Yes, upgrade or downgrade anytime.</p>
            </details>
            <details>
              <summary><span>03</span>Do prices include GST?</summary>
              <p>Prices are in INR and exclude applicable GST.</p>
            </details>
            <details>
              <summary><span>04</span>Can I cancel anytime?</summary>
              <p>Yes. See the Refund Policy for details.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="sec w">
        <div className="cb">
          <h2>Ready to simplify your billing?</h2>
          <p>Start your free 14-day trial. No credit card required.</p>
          <div className="cta">
            <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
            <button className="btn wh" onClick={() => onNavigate("BookDemo")}>Book a Demo</button>
          </div>
        </div>
      </section>
    </>
  );
}
