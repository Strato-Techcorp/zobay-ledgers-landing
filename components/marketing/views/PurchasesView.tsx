"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function PurchasesView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero w" style={{ backgroundImage: 'url("/images/hero/hero-banner.jpg")' }}>
        <span className="pill">
          <i />Purchases &amp; Payments
        </span>
        <h1>Manage Buying and Paying with Clarity</h1>
        <p>From request for quotation to supplier payment, keep every purchase organised.</p>
        <div className="cta">
          <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
          <button className="btn lt" onClick={() => onNavigate("Features")}>Book a Demo</button>
        </div>
      </section>

      <div className="w">
        <div className="sky vis">
          <div className="mc">
            <b>Purchase orders</b>
            <div className="row"><span>PO-218 · Patel Hardware</span><span className="chip b">Sent</span></div>
            <div className="row"><span>PO-219 · Iyer Textiles</span><span className="chip">Received</span></div>
            <div className="row"><span>PO-220 · Singh Agro</span><span className="chip r">Overdue</span></div>
          </div>
        </div>
      </div>

      <section className="sec w">
        <div className="ch">
          <span className="pill"><i />What&rsquo;s included</span>
          <h2>Everything you need, nothing you do not</h2>
        </div>
        <div className="g3">
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M3 4h3l2 11h10l2-8H7"/><circle cx="10" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>
              </svg>
            </span>
            <h3>Request for quotation</h3>
            <p>Ask suppliers for prices and compare replies.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M3 4h3l2 11h10l2-8H7"/><circle cx="10" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>
              </svg>
            </span>
            <h3>Purchase orders</h3>
            <p>Turn the best quote into an order in one click.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>
              </svg>
            </span>
            <h3>Purchase invoices</h3>
            <p>Record vendor bills against the order and stock.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>
              </svg>
            </span>
            <h3>Debit notes</h3>
            <p>Handle supplier returns and corrections cleanly.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 010 7"/>
              </svg>
            </span>
            <h3>Supplier balances</h3>
            <p>See what you owe, and to whom.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 11h18"/>
              </svg>
            </span>
            <h3>Payments (coming soon)</h3>
            <p>Customer receipts and supplier payments are on the way.</p>
          </div>
        </div>
      </section>

      <section className="sec w">
        <div style={{ marginBottom: 14 }}>
          <div className="cd wide">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>From request to receipt</h3>
              <p style={{ margin: "8px 0 14px" }}>Keep every step of buying connected, so nothing falls between papers.</p>
              <ul>
                <li>RFQ, order and bill linked together</li>
                <li>Stock updates when bills are recorded</li>
                <li>Input credit captured automatically</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                <b>Purchase orders</b>
                <div className="row"><span>PO-218 · Patel Hardware</span><span className="chip b">Sent</span></div>
                <div className="row"><span>PO-219 · Iyer Textiles</span><span className="chip">Received</span></div>
                <div className="row"><span>PO-220 · Singh Agro</span><span className="chip r">Overdue</span></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div className="cd wide rev">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>Know what you owe</h3>
              <p style={{ margin: "8px 0 14px" }}>Supplier balances update with every bill so you can plan payments.</p>
              <ul>
                <li>Dues by supplier and due date</li>
                <li>Full purchase history per party</li>
                <li>Payments module is coming soon</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                <b>Supplier balances</b>
                <div className="row"><span>Iyer Textiles</span><b>₹18,200 due</b></div>
                <div className="row"><span>Singh Agro</span><b>₹6,400 due</b></div>
                <div className="row"><span>Patel Hardware</span><b>₹0</b></div>
                <div className="row"><span>Payments</span><span className="chip b">Coming soon</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec w">
        <div className="sh">
          <div>
            <span className="pill"><i />How it works</span>
            <h2>Simple steps, <br />from start to finish</h2>
          </div>
          <p>Every workflow stays short, clear and easy to learn for your whole team.</p>
        </div>
        <div className="ls">
          <div>
            <div className="lr on">
              <span>01</span>
              <div>
                <h4>Request quotes</h4>
                <p>Send an RFQ to your suppliers.</p>
              </div>
            </div>
            <div className="lr">
              <span>02</span>
              <div>
                <h4>Raise a purchase order</h4>
                <p>Turn the best quote into an order.</p>
              </div>
            </div>
            <div className="lr">
              <span>03</span>
              <div>
                <h4>Record the bill</h4>
                <p>Match the bill to the order and stock.</p>
              </div>
            </div>
            <div className="lr">
              <span>04</span>
              <div>
                <h4>Review dues</h4>
                <p>Settle supplier dues with full history.</p>
              </div>
            </div>
          </div>
          <div style={{ minHeight: 340 }} className="ph d">
            <img src="/images/people/arjun-patel.jpg" alt="Supplier and Purchase Manager" /><div className="img-overlay" />
            <div className="stat">8<small>connected purchase documents</small></div>
          </div>
        </div>
      </section>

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
              <summary><span>01</span>Are payment features live?</summary>
              <p>Payments Overview, Customer Receipts and Supplier Payments are marked Coming Soon.</p>
            </details>
            <details>
              <summary><span>02</span>Can I track what I owe?</summary>
              <p>Yes. Supplier balances update with every bill.</p>
            </details>
            <details>
              <summary><span>03</span>Do I need accounting knowledge?</summary>
              <p>No. Zobay Ledgers is built for everyday business owners, with simple screens and plain language.</p>
            </details>
            <details>
              <summary><span>04</span>Is my data safe?</summary>
              <p>Yes. Your data is encrypted, backed up daily, and visible only to people you give access to.</p>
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
            <button className="btn wh" onClick={() => onNavigate("Features")}>Book a Demo</button>
          </div>
        </div>
      </section>
    </>
  );
}
