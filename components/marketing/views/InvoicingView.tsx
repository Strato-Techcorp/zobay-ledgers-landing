"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function InvoicingView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero w" style={{ backgroundImage: 'url("/images/hero/hero-accounting-desk.jpg")' }}>
        <span className="pill">
          <i />Invoicing &amp; Quotations
        </span>
        <h1>Create GST Invoices in Under a Minute</h1>
        <p>Quotations, proforma and tax invoices, credit notes and non-GST bills, all in one simple flow.</p>
        <div className="cta">
          <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
          <button className="btn lt" onClick={() => onNavigate("Features")}>Book a Demo</button>
        </div>
      </section>

      <div className="w">
        <div className="sky vis">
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

      <section className="sec w">
        <div className="ch">
          <span className="pill"><i />What&rsquo;s included</span>
          <h2>Everything you need, nothing you do not</h2>
        </div>
        <div className="g3">
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>
              </svg>
            </span>
            <h3>Tax invoices</h3>
            <p>Ready-to-send GST invoices with the tax split done for you.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>
              </svg>
            </span>
            <h3>Quotations &amp; proforma</h3>
            <p>Send price quotes and convert them to invoices in one click.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>
              </svg>
            </span>
            <h3>Credit notes</h3>
            <p>Handle returns and corrections without messy edits.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>
              </svg>
            </span>
            <h3>Non-GST bills</h3>
            <p>Bill customers and sales that do not need tax.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M4 9l1-5h14l1 5M4 9v11h16V9M10 20v-6h4v6"/>
              </svg>
            </span>
            <h3>Saved templates</h3>
            <p>Pick a design once and every document matches.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M13 3L5 14h6l-1 7 8-11h-6z"/>
              </svg>
            </span>
            <h3>Share anywhere</h3>
            <p>Send by WhatsApp, email or a link in one tap.</p>
          </div>
        </div>
      </section>

      <section className="sec w">
        <div style={{ marginBottom: 14 }}>
          <div className="cd wide">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>Quotation to invoice in one click</h3>
              <p style={{ margin: "8px 0 14px" }}>Send a price quote, then turn it into a tax invoice once it is accepted.</p>
              <ul>
                <li>Validity dates and status tracking</li>
                <li>Every item carries over to the invoice</li>
                <li>No retyping, no mistakes</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                <div className="row" style={{ border: 0, paddingTop: 0 }}>
                  <b>Quotation #QT-218</b><span className="chip b">Awaiting reply</span>
                </div>
                <div className="row"><span>Patel Hardware</span><b>14 items</b></div>
                <div className="row"><span>Valid till</span><b>24 Nov</b></div>
                <div className="row"><span>Total</span><b>₹61,400</b></div>
                <div className="row"><span>Next step</span><b>Convert to invoice</b></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div className="cd wide rev">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>Share and get paid faster</h3>
              <p style={{ margin: "8px 0 14px" }}>See what is paid, pending and overdue without opening a register.</p>
              <ul>
                <li>PDF by WhatsApp, email or link</li>
                <li>Record part payments and balance due</li>
                <li>Clear overdue list for follow-ups</li>
              </ul>
            </div>
            <div>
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
                <h4>Pick a customer</h4>
                <p>Choose a saved party or add a new one on the spot.</p>
              </div>
            </div>
            <div className="lr">
              <span>02</span>
              <div>
                <h4>Add items</h4>
                <p>Pull products with prices and tax pre-filled.</p>
              </div>
            </div>
            <div className="lr">
              <span>03</span>
              <div>
                <h4>Review and share</h4>
                <p>Download a PDF or share by WhatsApp and email.</p>
              </div>
            </div>
            <div className="lr">
              <span>04</span>
              <div>
                <h4>Track payment</h4>
                <p>See paid, pending and overdue at a glance.</p>
              </div>
            </div>
          </div>
          <div style={{ minHeight: 340 }} className="ph b">
            <img src="/images/people/rakesh-sharma.jpg" alt="Small Business Billing Specialist" /><div className="img-overlay" />
            <div className="stat">1M+<small>invoices created every month</small></div>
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
              <summary><span>01</span>Can I convert a quotation to an invoice?</summary>
              <p>Yes. One click turns an accepted quotation into a tax invoice with every item intact.</p>
            </details>
            <details>
              <summary><span>02</span>Can I create bills without GST?</summary>
              <p>Yes. Use a Non-GST Bill for customers or sales that do not need tax.</p>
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
