"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function InventoryView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero w" style={{ backgroundImage: 'url("/images/hero/hero-office.jpg")' }}>
        <span className="pill">
          <i />Inventory
        </span>
        <h1>Know Exactly What You Have in Stock</h1>
        <p>Add products once and watch stock update with every sale and purchase.</p>
        <div className="cta">
          <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
          <button className="btn lt" onClick={() => onNavigate("Features")}>Book a Demo</button>
        </div>
      </section>

      <div className="w">
        <div className="sky vis">
          <div className="mc">
            <b>Stock levels</b>
            <div className="row"><span>Cotton shirts</span><b>148</b></div>
            <div className="row"><span>Denim jeans</span><b>62</b></div>
            <div className="row"><span>Canvas shoes</span><span className="chip r">Low · 12</span></div>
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
                <path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>
              </svg>
            </span>
            <h3>Product catalogue</h3>
            <p>Store prices, tax rates and units for every item.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8"/>
              </svg>
            </span>
            <h3>Live stock levels</h3>
            <p>Quantities change as you bill and buy.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M13 3L5 14h6l-1 7 8-11h-6z"/>
              </svg>
            </span>
            <h3>Low-stock alerts</h3>
            <p>Reorder before you run out.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>
              </svg>
            </span>
            <h3>Units and variants</h3>
            <p>Pieces, kg, boxes and more.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6"/>
              </svg>
            </span>
            <h3>Stock value</h3>
            <p>See what your stock is worth today.</p>
          </div>
          <div className="cd h">
            <span className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>
              </svg>
            </span>
            <h3>Bulk import</h3>
            <p>Upload a spreadsheet to add many products.</p>
          </div>
        </div>
      </section>

      <section className="sec w">
        <div style={{ marginBottom: 14 }}>
          <div className="cd wide">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>Stock that updates itself</h3>
              <p style={{ margin: "8px 0 14px" }}>Sell an item and the count drops. Receive a purchase and it rises.</p>
              <ul>
                <li>Live quantity on every product</li>
                <li>No manual adjusting after each sale</li>
                <li>Stock value in your reports</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                <b>Stock levels</b>
                <div className="row"><span>Cotton shirts</span><b>148</b></div>
                <div className="row"><span>Denim jeans</span><b>62</b></div>
                <div className="row"><span>Canvas shoes</span><span className="chip r">Low · 12</span></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div className="cd wide rev">
            <div>
              <h3 style={{ fontSize: 20, letterSpacing: "-.025em" }}>Never run out of best sellers</h3>
              <p style={{ margin: "8px 0 14px" }}>Set a minimum level and get alerted before the shelf is empty.</p>
              <ul>
                <li>Low-stock list in one place</li>
                <li>Raise a purchase order from the alert</li>
                <li>Spot slow and fast movers</li>
              </ul>
            </div>
            <div>
              <div className="mc">
                <b>Low-stock alerts</b>
                <div className="row"><span>Canvas shoes</span><span className="chip r">12 left</span></div>
                <div className="row"><span>Leather belts</span><span className="chip r">7 left</span></div>
                <div className="row"><span>Cotton socks</span><span className="chip">Reordered</span></div>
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
                <h4>Add your products</h4>
                <p>Enter items one by one or in bulk.</p>
              </div>
            </div>
            <div className="lr">
              <span>02</span>
              <div>
                <h4>Bill with confidence</h4>
                <p>Stock reduces automatically on sale.</p>
              </div>
            </div>
            <div className="lr">
              <span>03</span>
              <div>
                <h4>Receive purchases</h4>
                <p>Stock increases when bills are recorded.</p>
              </div>
            </div>
            <div className="lr">
              <span>04</span>
              <div>
                <h4>Review and reorder</h4>
                <p>Spot slow and fast movers quickly.</p>
              </div>
            </div>
          </div>
          <div style={{ minHeight: 340 }} className="ph e">
            <img src="/images/people/stat-business.jpg" alt="Inventory and Warehouse Manager" /><div className="img-overlay" />
            <div className="stat">24/7<small>live stock across counter and online</small></div>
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
              <summary><span>01</span>Can I import my product list?</summary>
              <p>Yes. Upload a spreadsheet to add many products at once.</p>
            </details>
            <details>
              <summary><span>02</span>Does it support multiple units?</summary>
              <p>Yes. Pieces, kg, boxes and more.</p>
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
