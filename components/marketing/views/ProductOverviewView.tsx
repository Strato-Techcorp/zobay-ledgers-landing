"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function ProductOverviewView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero hero-wide" style={{ backgroundImage: 'url("/images/hero/hero-office.jpg")' }}>
        <span className="pill">
          <i />Product Overview
        </span>
        <h1>One Platform for Your Entire Business.</h1>
        <p>Sales, purchases, stock, payments, accounting and staff, connected and easy to use.</p>
        <div className="cta">
          <a className="btn dk" href={appRoute("/register")}>
            Get Started Free
          </a>
          <button className="btn lt" onClick={() => onNavigate("Features")}>
            Book a Demo
          </button>
        </div>
      </section>

      <section className="sec w">
        <div className="ch">
          <span className="pill"><i />Modules</span>
          <h2>Everything in One Place</h2>
          <p>Explore each part of Zobay Ledgers.</p>
        </div>
        <div className="g3">
          {/* Invoicing & Quotations */}
          <div className="cd cursor-pointer" onClick={() => onNavigate("Invoicing")}>
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" />
              </svg>
            </span>
            <h3>Invoicing &amp; Quotations</h3>
            <p>Create, send and track sales documents</p>
            <div className="hg">
              <div className="sky">
                <div className="mc">
                  <div className="row" style={{ border: 0, paddingTop: 0 }}>
                    <b>Invoice #INV-1042</b><span className="chip">Paid</span>
                  </div>
                  <div className="row"><span>Cotton shirts × 20</span><b>₹12,000</b></div>
                  <div className="row"><span>Denim × 10</span><b>₹9,500</b></div>
                  <div className="row"><span>GST 12%</span><b>₹2,580</b></div>
                  <div className="row"><b>Total</b><b>₹24,080</b></div>
                </div>
              </div>
            </div>
          </div>

          {/* GST & Compliance */}
          <div className="cd cursor-pointer" onClick={() => onNavigate("GST")}>
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <h3>GST &amp; Compliance</h3>
            <p>Tax-ready invoices, ITC and e-way bills</p>
            <div className="hg">
              <div className="sky">
                <div className="mc">
                  GST summary<span className="big">₹16,800</span>
                  <div className="prog"><i /></div>
                  <div className="row"><span>Output tax</span><b>₹48,200</b></div>
                  <div className="row"><span>Input credit</span><b>₹31,400</b></div>
                </div>
              </div>
            </div>
          </div>

          {/* Purchases & Payments */}
          <div className="cd cursor-pointer" onClick={() => onNavigate("Purchases")}>
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M3 4h3l2 11h10l2-8H7" /><circle cx="10" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" />
              </svg>
            </span>
            <h3>Purchases &amp; Payments</h3>
            <p>RFQs, purchase orders and supplier bills</p>
            <div className="hg">
              <div className="sky">
                <div className="mc">
                  <b>Purchase orders</b>
                  <div className="row"><span>PO-218 · Patel Hardware</span><span className="chip b">Sent</span></div>
                  <div className="row"><span>PO-219 · Iyer Textiles</span><span className="chip">Received</span></div>
                  <div className="row"><span>PO-220 · Singh Agro</span><span className="chip r">Overdue</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* Inventory */}
          <div className="cd cursor-pointer" onClick={() => onNavigate("Inventory")}>
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M3 7l9-4 9 4v10l-9 4-9-4z" /><path d="M3 7l9 4 9-4M12 11v10" />
              </svg>
            </span>
            <h3>Inventory</h3>
            <p>Live stock, units and low-stock alerts</p>
            <div className="hg">
              <div className="sky">
                <div className="mc">
                  <b>Stock levels</b>
                  <div className="row"><span>Cotton shirts</span><b>148</b></div>
                  <div className="row"><span>Denim jeans</span><b>62</b></div>
                  <div className="row"><span>Canvas shoes</span><span className="chip r">Low · 12</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* See all features */}
          <div className="cd cursor-pointer" onClick={() => onNavigate("Features")}>
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M13 3L5 14h6l-1 7 8-11h-6z" />
              </svg>
            </span>
            <h3>See all features</h3>
            <p>Explore every module</p>
            <div className="hg">
              <div className="sky">
                <div className="mc">
                  <b>Everything in one place</b>
                  <div className="tiles" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
                    <span>Sales</span><span>Purchase</span><span>Stock</span><span>GST</span>
                    <span>Books</span><span>Parties</span><span>Staff</span><span>Store</span>
                  </div>
                  <div className="prog"><i style={{ width: "100%" }} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Fits Together */}
      <section className="sec w">
        <div className="sh">
          <div>
            <span className="pill"><i />How It Fits Together</span>
            <h2>From Sale to Books, Automatically</h2>
          </div>
          <p>Every invoice, bill and payment flows into your stock and accounts.</p>
        </div>
        <div className="ls">
          <div>
            <div className="lr on">
              <span>01</span>
              <div>
                <h4>Sell</h4>
                <p>Quotations, invoices and credit notes.</p>
              </div>
            </div>
            <div className="lr">
              <span>02</span>
              <div>
                <h4>Buy</h4>
                <p>RFQs, purchase orders and bills.</p>
              </div>
            </div>
            <div className="lr">
              <span>03</span>
              <div>
                <h4>Track</h4>
                <p>Stock, parties and payments in sync.</p>
              </div>
            </div>
            <div className="lr">
              <span>04</span>
              <div>
                <h4>Report</h4>
                <p>P&amp;L, balance sheet and GST at a glance.</p>
              </div>
            </div>
          </div>
          <div style={{ minHeight: 340 }} className="ph e">
            <img src="/images/people/meera-iyer.jpg" alt="Connected Business Operations Specialist" /><div className="img-overlay" />
            <div className="stat">8<small>connected modules</small></div>
          </div>
        </div>
      </section>

      {/* One Account */}
      <section className="sec w">
        <div className="cd wide rev">
          <div>
            <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>One account, many businesses and people</h3>
            <p style={{ margin: "8px 0 14px" }}>
              Run more than one business from the same login and give each team member only what they need.
            </p>
            <ul>
              <li>Separate books for every business</li>
              <li>Roles for staff, accountants and owners</li>
              <li>Every change recorded in an activity trail</li>
            </ul>
          </div>
          <div>
            <div className="mc">
              <b>Team access</b>
              <div className="row"><span>Anita · Accountant</span><b>Full books</b></div>
              <div className="row"><span>Ravi · Sales</span><b>Invoices</b></div>
              <div className="row"><span>Meena · Store</span><b>Inventory</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec w">
        <div className="faq">
          <div>
            <span className="pill"><i />FAQ</span>
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know, explained clearly and simply.</p>
            <a className="btn dk sm" href="/About/contact">Contact Support</a>
          </div>
          <div>
            <details open>
              <summary><span>01</span>Is Zobay Ledgers only for GST-registered businesses?</summary>
              <p>No. You can create GST invoices or simple non-GST bills.</p>
            </details>
            <details>
              <summary><span>02</span>Can I use it on my phone?</summary>
              <p>Yes. The interface works on phones, tablets and computers.</p>
            </details>
            <details>
              <summary><span>03</span>Can my accountant access my books?</summary>
              <p>Yes. Invite your CA with a dedicated role.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="sec w">
        <div className="cb">
          <h2>Ready to simplify your billing?</h2>
          <p>Start your free 14-day trial. No credit card required.</p>
          <div className="cta">
            <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
            <button className="btn wh" onClick={() => onNavigate("Features")}>Book a Demo</button>
          </div>
        </div>
      </section>
    </>
  );
}
