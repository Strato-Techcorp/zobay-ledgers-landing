"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function FeaturesView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero w" style={{ backgroundImage: 'url("/images/hero/hero-office.jpg")' }}>
        <span className="pill">
          <i />All Features
        </span>
        <h1>Every Tool Your Business Needs.</h1>
        <p>Nine modules that work together, from the first quotation to the final balance sheet.</p>
        <div className="cta">
          <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
          <button className="btn lt" onClick={() => onNavigate("BookDemo")}>Book a Demo</button>
        </div>
      </section>

      <section className="sec w">
        <div className="g2">
          {/* Invoicing */}
          <div className="cd cursor-pointer" onClick={() => onNavigate("Invoicing")}>
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>
              </svg>
            </span>
            <h3>Invoicing &amp; Quotations</h3>
            <p>Create every sales document.</p>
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

          {/* GST */}
          <div className="cd cursor-pointer" onClick={() => onNavigate("GST")}>
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>
              </svg>
            </span>
            <h3>GST &amp; Compliance</h3>
            <p>Stay tax-ready.</p>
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

          {/* Purchases */}
          <div className="cd cursor-pointer" onClick={() => onNavigate("Purchases")}>
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M3 4h3l2 11h10l2-8H7"/><circle cx="10" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>
              </svg>
            </span>
            <h3>Purchases &amp; Payments</h3>
            <p>Manage buying and paying.</p>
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
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>
              </svg>
            </span>
            <h3>Inventory</h3>
            <p>Track stock live.</p>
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
        </div>
      </section>

      <section className="sec w">
        <div className="ch">
          <span className="pill"><i />And More</span>
          <h2>Also Included in Every Plan</h2>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div className="cd wide">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>Accounting &amp; Reports</h3>
              <p style={{ margin: "8px 0 14px" }}>Double-entry books run quietly behind every transaction, with reports you can read.</p>
              <ul>
                <li>Profit &amp; Loss and Balance Sheet</li>
                <li>Full transaction history</li>
                <li>Share with your CA securely</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                <b>Profit &amp; Loss</b>
                <div className="row"><span>Sales</span><b>₹4,82,000</b></div>
                <div className="row"><span>Purchases</span><b>₹2,91,500</b></div>
                <div className="row"><span>Expenses</span><b>₹48,300</b></div>
                <div className="row"><span>Net profit</span><b>₹1,42,200</b></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div className="cd wide rev">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>Parties</h3>
              <p style={{ margin: "8px 0 14px" }}>Keep customers and suppliers together with balances and history.</p>
              <ul>
                <li>Customer and supplier profiles</li>
                <li>Party statements in seconds</li>
                <li>Know who owes you and whom you owe</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                <b>Customers</b>
                <div className="row"><span>Sharma Traders</span><b>₹24,500 due</b></div>
                <div className="row"><span>Kapoor &amp; Sons</span><b>₹0</b></div>
                <div className="row"><span>Patel Hardware</span><b>₹8,250 due</b></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div className="cd wide">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>Staff &amp; Access Control</h3>
              <p style={{ margin: "8px 0 14px" }}>Add your team and control what each person can see and do.</p>
              <ul>
                <li>Ready-made roles</li>
                <li>Module-level permissions</li>
                <li>Activity trail for every change</li>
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
        </div>

        <div style={{ marginBottom: 14 }}>
          <div className="cd wide rev">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>Online Store</h3>
              <p style={{ margin: "8px 0 14px" }}>Publish your product list as a simple storefront and take orders.</p>
              <ul>
                <li>Instant storefront link</li>
                <li>Stock synced with your counter</li>
                <li>Online orders become invoices</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                <b>My Online Store</b>
                <div className="tiles">
                  <span>Shirts<br />₹600</span><span>Denim<br />₹950</span><span>Shoes<br />₹1,200</span><span>Caps<br />₹250</span>
                </div>
                <span className="chip">Store live</span>
              </div>
            </div>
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
