"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function GSTView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero w" style={{ backgroundImage: 'url("/images/hero/hero-banner.jpg")' }}>
        <span className="pill">
          <i />GST &amp; Compliance
        </span>
        <h1>Stay GST-Ready, Without the Headache</h1>
        <p>Track output tax, claim input credit and keep every compliance document in one place.</p>
        <div className="cta">
          <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
          <button className="btn lt" onClick={() => onNavigate("Features")}>Book a Demo</button>
        </div>
      </section>

      <div className="w">
        <div className="sky vis">
          <div className="mc">
            GST summary<span className="big">₹16,800</span>
            <div className="prog"><i /></div>
            <div className="row"><span>Output tax</span><b>₹48,200</b></div>
            <div className="row"><span>Input credit</span><b>₹31,400</b></div>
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
                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>
              </svg>
            </span>
            <h3>Automatic GST</h3>
            <p>Correct CGST, SGST and IGST on every invoice.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6"/>
              </svg>
            </span>
            <h3>Input tax credit</h3>
            <p>See claimable credit from purchase bills instantly.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>
              </svg>
            </span>
            <h3>E-way bills</h3>
            <p>Prepare transport documents for outward consignments.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>
              </svg>
            </span>
            <h3>HSN and SAC codes</h3>
            <p>Store codes against products and services once.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8"/>
              </svg>
            </span>
            <h3>GST summary</h3>
            <p>Output tax, credit and net payable on one screen.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0E9F78" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M13 3L5 14h6l-1 7 8-11h-6z"/>
              </svg>
            </span>
            <h3>Return tracking</h3>
            <p>Know what is ready to file and what is pending.</p>
          </div>
        </div>
      </section>

      <section className="sec w">
        <div style={{ marginBottom: 14 }}>
          <div className="cd wide">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>See your tax position at a glance</h3>
              <p style={{ margin: "8px 0 14px" }}>Every invoice and bill feeds one clear GST summary.</p>
              <ul>
                <li>Output tax against input credit</li>
                <li>Net payable to the government</li>
                <li>Period-wise view for easy review</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                GST summary<span className="big">₹16,800</span>
                <div className="prog"><i /></div>
                <div className="row"><span>Output tax</span><b>₹48,200</b></div>
                <div className="row"><span>Input credit</span><b>₹31,400</b></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div className="cd wide rev">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>E-way bills without the hassle</h3>
              <p style={{ margin: "8px 0 14px" }}>Generate the details your transporter needs from the invoice itself.</p>
              <ul>
                <li>Consignment and vehicle details</li>
                <li>Linked to the sales invoice</li>
                <li>Kept with your records</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                <div className="row" style={{ border: 0, paddingTop: 0 }}>
                  <b>E-way bill</b><span className="chip">Generated</span>
                </div>
                <div className="row"><span>Consignment value</span><b>₹84,500</b></div>
                <div className="row"><span>Vehicle</span><b>MH 12 AB 1234</b></div>
                <div className="row"><span>Valid till</span><b>25 Nov</b></div>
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
                <h4>Record sales and purchases</h4>
                <p>Every invoice and bill feeds your GST numbers.</p>
              </div>
            </div>
            <div className="lr">
              <span>02</span>
              <div>
                <h4>Review your tax position</h4>
                <p>See output tax, credit and net payable together.</p>
              </div>
            </div>
            <div className="lr">
              <span>03</span>
              <div>
                <h4>Track your GST return</h4>
                <p>Know what is ready to file and what is pending.</p>
              </div>
            </div>
            <div className="lr">
              <span>04</span>
              <div>
                <h4>Keep proof handy</h4>
                <p>All documents stay organised and searchable.</p>
              </div>
            </div>
          </div>
          <div style={{ minHeight: 340 }} className="ph a">
            <img src="/images/people/hero-owner.jpg" alt="GST Tax Consultant" /><div className="img-overlay" />
            <div className="stat">100%<small>GST-ready invoices on every plan</small></div>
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
              <summary><span>01</span>Does it support GST returns?</summary>
              <p>You can track return status and prepare the figures. Filing support depends on your plan.</p>
            </details>
            <details>
              <summary><span>02</span>Which GST rates are supported?</summary>
              <p>All standard rates, plus exempt and nil-rated items.</p>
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
