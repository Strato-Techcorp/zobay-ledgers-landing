"use client";

import React, { useState, useEffect } from "react";
import PageInteractiveHero from "../PageInteractiveHero";
import TerracottaCtaBanner from "../TerracottaCtaBanner";

interface SolutionsHubViewProps {
  onNavigate: (page: string, sec?: string) => void;
  activeSec: string;
}

export default function SolutionsHubView({ onNavigate, activeSec }: SolutionsHubViewProps) {
  const [activeTab, setActiveTab] = useState<string>("retail");

  useEffect(() => {
    if (activeSec) {
      setActiveTab(activeSec);
      const el = document.getElementById(`s-${activeSec}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [activeSec]);

  useEffect(() => {
    const sectionIds = ["retail", "wholesale", "manufacturing", "services", "businessowners"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("s-", "");
            setActiveTab(id);
          }
        });
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: 0.1 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(`s-${id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleTabClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(id);
    const target = document.getElementById(`s-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.history.replaceState) {
        window.history.replaceState(null, "", `#/Solutions#s-${id}`);
      }
    }
  };

  const isDarkActive = ["wholesale", "services"].includes(activeTab);

  return (
    <div className="solutions-hub-view">
      <PageInteractiveHero
        pill="Solutions"
        title="Built for How You Do Business."
        description="Pick your industry or role on the left and see how Zobay Ledgers fits. Everything is on this page."
        primaryBtnText="Get Started Free"
        secondaryBtnText="Talk to Sales"
        secondaryBtnHref="#/Company/contact"
      />

      <div className="features-shell" id="solutions">
        <div className={`lay pl ${isDarkActive ? "dk" : ""}`}>
          {/* Left Navigation Sidebar: Pure White, Matching Top Navbar */}
          <aside className="sd">
            <b>Solutions</b>
            <a
              href="#s-retail"
              className={activeTab === "retail" ? "on" : ""}
              onClick={(e) => handleTabClick("retail", e)}
            >
              <span className="ico">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M4 9l1-5h14l1 5M4 9v11h16V9M10 20v-6h4v6" />
                </svg>
              </span>
              <span>Retail</span>
            </a>

            <a
              href="#s-wholesale"
              className={activeTab === "wholesale" ? "on" : ""}
              onClick={(e) => handleTabClick("wholesale", e)}
            >
              <span className="ico">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 010 7" />
                </svg>
              </span>
              <span>Wholesale & Distribution</span>
            </a>

            <a
              href="#s-manufacturing"
              className={activeTab === "manufacturing" ? "on" : ""}
              onClick={(e) => handleTabClick("manufacturing", e)}
            >
              <span className="ico">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M3 7l9-4 9 4v10l-9 4-9-4z" />
                  <path d="M3 7l9 4 9-4M12 11v10" />
                </svg>
              </span>
              <span>Manufacturing</span>
            </a>

            <a
              href="#s-services"
              className={activeTab === "services" ? "on" : ""}
              onClick={(e) => handleTabClick("services", e)}
            >
              <span className="ico">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M6 3h8l4 4v14H6z" />
                  <path d="M14 3v4h4M9 12h6M9 16h6" />
                </svg>
              </span>
              <span>Services & Freelancers</span>
            </a>

            <a
              href="#s-businessowners"
              className={activeTab === "businessowners" ? "on" : ""}
              onClick={(e) => handleTabClick("businessowners", e)}
            >
              <span className="ico">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8" />
                </svg>
              </span>
              <span>Business Owners</span>
            </a>
          </aside>

          {/* Main Content Area: 5 Full-Screen Showcase Sections */}
          <div className="mn">
            {/* 01 · Retail (Light Theme) */}
            <section className="fb lt" id="s-retail" aria-labelledby="h-retail">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>01 · RETAIL</span>
                    <h2 id="h-retail">Serve customers faster at the counter.</h2>
                  </div>
                  <p>Spend less time preparing bills and more time serving customers. Zobay Ledgers keeps sales, payments and stock moving together throughout the day.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Walk-in sale</b>
                          <span className="chip">Paid · UPI</span>
                        </div>
                        <div className="r"><span>Cotton shirt × 2</span><b>₹1,200</b></div>
                        <div className="r"><span>Receipt</span><b><span className="chip b">Shared</span></b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Bill customers in seconds</h3>
                      <p>Find saved products, apply prices and discounts, record payment and share a receipt without slowing down the counter.</p>
                      <div className="fc-badges">
                        <span>Fast Barcode & Search</span>
                        <span>UPI / Cash / Card</span>
                        <span>Instant WhatsApp Receipt</span>
                      </div>
                      <span className="bn">Shorter queues and faster customer service.</span>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Stock</b>
                          <span className="chip b">Real-time</span>
                        </div>
                        <div className="r"><span>Cotton shirts</span><b>148 available</b></div>
                        <div className="r"><span>Canvas shoes</span><b><span className="chip r">Low · 12</span></b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Know what is available</h3>
                      <p>Stock reduces after every sale and increases when purchases are received, so you can sell with confidence.</p>
                      <div className="fc-badges">
                        <span>Automatic Deduction</span>
                        <span>Low-Stock Alerts</span>
                        <span>Reorder Thresholds</span>
                      </div>
                      <span className="bn">Fewer stock surprises and fewer promises you cannot fulfil.</span>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>Close the day with clarity</h3>
                      <p>Review daily sales, cash, digital payments, GST and low-stock items from one simple view.</p>
                      <div className="fc-badges">
                        <span>Day-End Summary</span>
                        <span>Cash Drawer Balancing</span>
                        <span>Daily GST Register</span>
                      </div>
                      <span className="bn">Know how the day performed without checking multiple registers.</span>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Day-end summary</b>
                          <span className="chip">Today</span>
                        </div>
                        <div className="tl c3">
                          <div><small>Today’s sales</small><b>₹1,24,800</b></div>
                          <div><small>Low-stock items</small><b>3</b></div>
                          <div><small>Receipts</small><b>Cash · UPI · Card</b></div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
                <footer className="spf">
                  <span>Best for retail shops, counters and owner-operated businesses.</span>
                  <button className="btn dk sm" onClick={() => onNavigate("Product", "invoicing")}>
                    See retail benefits →
                  </button>
                </footer>
              </div>
            </section>

            {/* 02 · Wholesale & Distribution (Dark Theme) */}
            <section className="fb dk" id="s-wholesale" aria-labelledby="h-wholesale">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>02 · WHOLESALE & DISTRIBUTION</span>
                    <h2 id="h-wholesale">Stay in control of every party and order.</h2>
                  </div>
                  <p>Manage quotations, customer dues, supplier orders and stock without losing track of the many transactions behind your business.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Quotation #QT-218</b>
                          <span className="chip">Accepted</span>
                        </div>
                        <div className="r"><span>Customer</span><b>Patel Hardware</b></div>
                        <div className="r"><span>Items</span><b>14</b></div>
                        <div className="r t"><span>Total</span><b>₹61,400</b></div>
                        <span className="ab">Convert to invoice →</span>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Respond to orders quickly</h3>
                      <p>Create quotations with multiple products, send them to customers and convert accepted quotes into invoices without retyping.</p>
                      <div className="fc-badges">
                        <span>Multi-Item Quotations</span>
                        <span>1-Click Conversion</span>
                        <span>Price Tier Rules</span>
                      </div>
                      <span className="bn">Respond faster and reduce order-entry work.</span>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Party balance</b>
                          <span className="chip b">Statement</span>
                        </div>
                        <div className="r"><span>Sharma Traders</span><b>₹24,500 due</b></div>
                        <div className="r"><span>Statement</span><b><span className="chip b">Ready to share</span></b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Know who owes you</h3>
                      <p>See customer balances, overdue amounts, payment history and statements by party and by age.</p>
                      <div className="fc-badges">
                        <span>Party Ledgers</span>
                        <span>Aging Analysis</span>
                        <span>Statement Sharing</span>
                      </div>
                      <span className="bn">Follow up with customers using facts instead of guesswork.</span>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>Keep suppliers and stock aligned</h3>
                      <p>Connect supplier quotations, purchase orders, vendor bills and received stock in one traceable flow.</p>
                      <div className="fc-badges">
                        <span>Purchase Orders</span>
                        <span>Vendor Bills</span>
                        <span>Stock Receipt Sync</span>
                      </div>
                      <span className="bn">Avoid missing stock, duplicate ordering and unclear supplier dues.</span>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Purchase flow</b>
                          <span className="chip">In progress</span>
                        </div>
                        <div className="stp">
                          <span>RFQ</span>
                          <em>→</em>
                          <span>Purchase order</span>
                          <em>→</em>
                          <span className="on">Received</span>
                          <em>→</em>
                          <span>Vendor bill</span>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
                <footer className="spf">
                  <span>Best for distributors, traders and businesses managing many customers or suppliers.</span>
                  <button className="btn wh sm" onClick={() => onNavigate("Product", "purchases")}>
                    See wholesale benefits →
                  </button>
                </footer>
              </div>
            </section>

            {/* 03 · Manufacturing (Light Theme) */}
            <section className="fb lt" id="s-manufacturing" aria-labelledby="h-manufacturing">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>03 · MANUFACTURING</span>
                    <h2 id="h-manufacturing">Keep materials, production and sales connected.</h2>
                  </div>
                  <p>Understand what you buy, what you hold and what you sell, while keeping GST, purchases and stock information together.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Raw material</b>
                          <span className="chip b">Inventory</span>
                        </div>
                        <div className="r"><span>Cotton yarn</span><b>420 kg</b></div>
                        <div className="r"><span>Packing boxes</span><b><span className="chip r">Low</span></b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Know what is available for production</h3>
                      <p>Track raw materials, packaging items and finished goods separately so your team knows what can be used, sold or reordered.</p>
                      <div className="fc-badges">
                        <span>Raw Material Tracking</span>
                        <span>Finished Goods Batches</span>
                        <span>Packaging Inventory</span>
                      </div>
                      <span className="bn">Reduce stoppages caused by missing materials.</span>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>PO-219</b>
                          <span className="chip">Received</span>
                        </div>
                        <div className="r"><span>Supplier</span><b>Iyer Textiles</b></div>
                        <div className="r"><span>Stock</span><b><span className="chip b">Updated</span></b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Keep supplier buying organised</h3>
                      <p>Request supplier quotes, raise purchase orders, record bills and update stock when materials are received.</p>
                      <div className="fc-badges">
                        <span>Vendor Quotations</span>
                        <span>Material Inward Receipt</span>
                        <span>Input Tax Reconciliation</span>
                      </div>
                      <span className="bn">Create a clearer trail from supplier request to material receipt.</span>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>See the numbers behind every sale</h3>
                      <p>Review purchase costs, margins, input credit, GST and e-way bill information before goods move out.</p>
                      <div className="fc-badges">
                        <span>Unit Cost Margins</span>
                        <span>Input Tax Credit</span>
                        <span>Outward E-way Bill</span>
                      </div>
                      <span className="bn">Make margin and dispatch decisions with more confidence.</span>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Before dispatch</b>
                          <span className="chip b">Compliance</span>
                        </div>
                        <div className="tl c3">
                          <div><small>Purchase cost</small><b>₹2,91,500</b></div>
                          <div><small>GST credit</small><b>₹31,400</b></div>
                          <div><small>Outward e-way bill</small><b>Generated</b></div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
                <footer className="spf">
                  <span>Best for small and growing manufacturers managing raw materials, finished goods and margins.</span>
                  <button className="btn dk sm" onClick={() => onNavigate("Product", "inventory")}>
                    See manufacturing benefits →
                  </button>
                </footer>
              </div>
            </section>

            {/* 04 · Services & Freelancers (Dark Theme) */}
            <section className="fb dk" id="s-services" aria-labelledby="h-services">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>04 · SERVICES & FREELANCERS</span>
                    <h2 id="h-services">Look professional from the first quote.</h2>
                  </div>
                  <p>Create clear estimates, invoice completed work and follow up on payments without paperwork taking over your day.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Quotation</b>
                          <span className="chip b">Sent</span>
                        </div>
                        <div className="r"><span>Website design</span><b>₹46,000</b></div>
                        <div className="r"><span>Hosting (1 year)</span><b>₹6,000</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Send a clear quote quickly</h3>
                      <p>Create polished quotations with services, quantities, fees, taxes, timelines and payment terms.</p>
                      <div className="fc-badges">
                        <span>Service Line Items</span>
                        <span>Payment Milestones</span>
                        <span>Custom Scope & Terms</span>
                      </div>
                      <span className="bn">Make a professional first impression and reduce back-and-forth.</span>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Accepted quote</b>
                          <span className="chip">Approved</span>
                        </div>
                        <div className="stp">
                          <span>Accepted quote</span>
                          <em>→</em>
                          <span className="on">Tax invoice</span>
                        </div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Turn approved work into an invoice</h3>
                      <p>Convert the accepted quote into an invoice while keeping the client, work details and agreed amount connected.</p>
                      <div className="fc-badges">
                        <span>1-Click Conversion</span>
                        <span>Automatic GST Rules</span>
                        <span>Branded PDF Invoices</span>
                      </div>
                      <span className="bn">Bill sooner without rebuilding the document from scratch.</span>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>See what is still due</h3>
                      <p>Track sent, paid, partially paid and overdue invoices, then share statements when a client needs a reminder.</p>
                      <div className="fc-badges">
                        <span>Part-Payment Tracking</span>
                        <span>Instant WhatsApp Link</span>
                        <span>Client Statement PDF</span>
                      </div>
                      <span className="bn">Improve cash flow without awkward manual tracking.</span>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Invoice #INV-2051</b>
                          <span className="chip b">Partially paid</span>
                        </div>
                        <div className="r"><span>Balance due</span><b>₹54,280</b></div>
                        <div className="r"><span>Statement</span><b><span className="chip b">Ready to share</span></b></div>
                      </div>
                    </div>
                  </article>
                </div>
                <footer className="spf">
                  <span>Best for consultants, agencies, designers, contractors and independent professionals.</span>
                  <button className="btn wh sm" onClick={() => onNavigate("Product", "invoicing")}>
                    See services benefits →
                  </button>
                </footer>
              </div>
            </section>

            {/* 05 · Business Owners (Light Theme) */}
            <section className="fb lt" id="s-businessowners" aria-labelledby="h-businessowners">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>05 · BUSINESS OWNERS</span>
                    <h2 id="h-businessowners">See the business before making the next decision.</h2>
                  </div>
                  <p>Bring sales, purchases, tax, stock, cash and profit into one clear view so you can act without waiting for month-end.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Financial overview</b>
                          <span className="chip">Real-time</span>
                        </div>
                        <div className="tl c2">
                          <div><small>Sales</small><b>₹4,82,000</b></div>
                          <div><small>GST payable</small><b>₹16,800</b></div>
                          <div><small>Stock value</small><b>₹9,24,500</b></div>
                          <div><small>Net profit</small><b>₹1,82,400</b></div>
                        </div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>See the numbers that matter</h3>
                      <p>Review sales, purchases, profit, GST, customer dues and stock value from one owner-friendly dashboard.</p>
                      <div className="fc-badges">
                        <span>Live Owner Dashboard</span>
                        <span>Cash Flow Summary</span>
                        <span>Stock Asset Valuation</span>
                      </div>
                      <span className="bn">Spend less time collecting updates from different people.</span>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Staff access roles</b>
                          <span className="chip b">3 Active</span>
                        </div>
                        <div className="r"><span>Billing team</span><b><span className="chip b">Invoices</span></b></div>
                        <div className="r"><span>Purchase team</span><b><span className="chip b">Purchases</span></b></div>
                        <div className="r"><span>Owner</span><b><span className="chip">Reports</span></b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Give your team the right access</h3>
                      <p>Let staff handle daily billing and purchases while you retain visibility over sensitive reports and business numbers.</p>
                      <div className="fc-badges">
                        <span>Role-Based Permissions</span>
                        <span>Hidden P&L Access</span>
                        <span>Audit Action Log</span>
                      </div>
                      <span className="bn">Delegate work without losing control.</span>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>Plan with real numbers</h3>
                      <p>Use current cash, profit, stock and dues information to decide what to reorder, collect, spend or improve next.</p>
                      <div className="fc-badges">
                        <span>Daily Decisions</span>
                        <span>Month-End Projections</span>
                        <span>Tax Balance Alerts</span>
                      </div>
                      <span className="bn">Replace delayed updates with practical daily decisions.</span>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Profit this month</b>
                          <span className="chip">Nov 2026</span>
                        </div>
                        <span className="bg">₹1,82,400</span>
                        <div className="bars">
                          <i style={{ height: "35%" }}></i>
                          <i style={{ height: "50%" }}></i>
                          <i style={{ height: "42%" }}></i>
                          <i className="on" style={{ height: "90%" }}></i>
                          <i style={{ height: "58%" }}></i>
                          <i style={{ height: "70%" }}></i>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
                <footer className="spf">
                  <span>Best for owners who want control without waiting for an accountant’s month-end update.</span>
                  <button className="btn dk sm" onClick={() => onNavigate("Product", "accounting")}>
                    See owner benefits →
                  </button>
                </footer>
              </div>
            </section>
          </div>
        </div>
      </div>

      <TerracottaCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
