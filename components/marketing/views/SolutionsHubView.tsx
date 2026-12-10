"use client";

import React, { useState, useEffect } from "react";
import PageInteractiveHero from "../PageInteractiveHero";
import TerracottaCtaBanner from "../TerracottaCtaBanner";

interface SolutionsHubViewProps {
  onNavigate: (page: string, sec?: string) => void;
  activeSec: string;
}

export default function SolutionsHubView({ onNavigate, activeSec }: SolutionsHubViewProps) {
  const [activeTab, setActiveTab] = useState<string>(() => activeSec || "retail");
  const isManualScrollingRef = React.useRef<boolean>(Boolean(activeSec));

  useEffect(() => {
    if (activeSec) {
      setActiveTab(activeSec);
      const el = document.getElementById(`s-${activeSec}`);
      if (el) {
        isManualScrollingRef.current = true;
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        const timer = window.setTimeout(() => {
          isManualScrollingRef.current = false;
        }, 750);
        return () => window.clearTimeout(timer);
      }
    }
  }, [activeSec]);

  useEffect(() => {
    const sectionIds = ["retail", "wholesale", "manufacturing", "services", "businessowners"];
    let ticking = false;

    const updateActiveTab = () => {
      if (isManualScrollingRef.current) return;
      const triggerY = Math.round(window.innerHeight * 0.42);
      let nextActive = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(`s-${id}`);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          nextActive = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
        nextActive = sectionIds[sectionIds.length - 1];
      }

      setActiveTab((prev) => (prev === nextActive ? prev : nextActive));
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveTab();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateActiveTab();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTabClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(id);
    const target = document.getElementById(`s-${id}`);
    if (target) {
      isManualScrollingRef.current = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        isManualScrollingRef.current = false;
      }, 750);
      if (window.history.replaceState) {
        window.history.replaceState(null, "", `/Solutions/${id}`);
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
        secondaryBtnHref="/About/contact"
      />

      <div className="features-shell" id="solutions">
        <div className="container-x">
          <div className={`features-layout pl ${isDarkActive ? "dk" : ""}`}>
            {/* Left Navigation Sidebar */}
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
              <section className="fb sec-mist" id="s-retail" aria-labelledby="h-retail">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">01 · RETAIL</span>
                      <h2 id="h-retail">Serve customers faster at the counter.</h2>
                    </div>
                    <p>Spend less time preparing bills and more time serving customers. Zobay Ledgers keeps sales, payments and stock moving together throughout the day.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Receipt · Shared</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Walk-in sale</b>
                              </div>
                              <span className="z-tag chip-green">Paid · UPI</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Cotton shirt × 2</small>
                                <strong>₹1,200</strong>
                              </div>
                              <div>
                                <small>Receipt</small>
                                <span>Shared</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Bill customers in seconds</h3>
                        <p>Find saved products, apply prices and discounts, record payment and share a receipt without slowing down the counter.</p>
                        <span className="bn">Shorter queues and faster customer service.</span>
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Updated on every bill</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Stock</b>
                              </div>
                              <span className="z-tag chip-blue">Real-time</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Cotton shirts</small>
                                <strong>148</strong>
                              </div>
                              <div>
                                <small>Canvas shoes</small>
                                <span>12 left</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "82%" }} className="bar-green" />
                              <span style={{ width: "18%" }} className="bar-red" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Know what is available</h3>
                        <p>Stock reduces after every sale and increases when purchases are received, so you can sell with confidence.</p>
                        <span className="bn">Fewer stock surprises and fewer promises you cannot fulfil.</span>
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>Close the day with clarity</h3>
                        <p>Review daily sales, cash, digital payments, GST and low-stock items from one simple view.</p>
                        <span className="bn">Know how the day performed without checking multiple registers.</span>
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Cash · UPI · Card</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Day-end summary</b>
                              </div>
                              <span className="z-tag chip-green">Today</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Today’s sales</small>
                                <strong>₹1,24,800</strong>
                              </div>
                              <div>
                                <small>Low-stock items</small>
                                <span>3 items</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "52%" }} className="bar-green" />
                              <span style={{ width: "33%" }} className="bar-blue" />
                              <span style={{ width: "15%" }} className="bar-amber" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                  <footer className="spf">
                    <span>Best for retail shops, counters and owner-operated businesses.</span>
                    <button className="btn dk sm" onClick={() => onNavigate("Product", "inventory")}>
                      See retail benefits →
                    </button>
                  </footer>
                </div>
              </section>

              {/* 02 · Wholesale & Distribution (Dark Theme) */}
              <section className="fb sec-teal" id="s-wholesale" aria-labelledby="h-wholesale">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">02 · WHOLESALE & DISTRIBUTION</span>
                      <h2 id="h-wholesale">Stay in control of every party and order.</h2>
                    </div>
                    <p>Manage quotations, customer dues, supplier orders and stock without losing track of the many transactions behind your business.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>14 items · Ready to convert</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-party">
                                <span className="z-avatar av-green">PH</span>
                                <div>
                                  <b>Patel Hardware</b>
                                  <small>Quotation #QT-218</small>
                                </div>
                              </div>
                              <span className="z-tag chip-green">Accepted</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Total (14 items)</small>
                                <strong>₹61,400</strong>
                              </div>
                              <span className="ab">Convert to invoice →</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Respond to orders quickly</h3>
                        <p>Create quotations with multiple products, send them to customers and convert accepted quotes into invoices without retyping.</p>
                        <span className="bn">Respond faster and reduce order-entry work.</span>
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Statement · Ready to share</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-party">
                                <span className="z-avatar av-blue">ST</span>
                                <div>
                                  <b>Sharma Traders</b>
                                  <small>Party balance</small>
                                </div>
                              </div>
                              <span className="z-tag chip-blue">Statement</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Balance due</small>
                                <strong>₹24,500</strong>
                              </div>
                              <div>
                                <small>Statement</small>
                                <span>Ready to share</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Know who owes you</h3>
                        <p>See customer balances, overdue amounts, payment history and statements by party and by age.</p>
                        <span className="bn">Follow up with customers using facts instead of guesswork.</span>
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>Keep suppliers and stock aligned</h3>
                        <p>Connect supplier quotations, purchase orders, vendor bills and received stock in one traceable flow.</p>
                        <span className="bn">Avoid missing stock, duplicate ordering and unclear supplier dues.</span>
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>RFQ → Purchase order → Received → Vendor bill</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Purchase flow</b>
                              </div>
                              <span className="z-tag chip-green">In progress</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Current step</small>
                                <strong>Received</strong>
                              </div>
                              <div>
                                <small>Next</small>
                                <span>Vendor bill</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "75%" }} className="bar-green" />
                              <span style={{ width: "25%" }} className="bar-muted" />
                            </div>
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
              <section className="fb sec-mist" id="s-manufacturing" aria-labelledby="h-manufacturing">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">03 · MANUFACTURING</span>
                      <h2 id="h-manufacturing">Keep materials, production and sales connected.</h2>
                    </div>
                    <p>Understand what you buy, what you hold and what you sell, while keeping GST, purchases and stock information together.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Packing boxes · Low</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Raw material</b>
                              </div>
                              <span className="z-tag chip-blue">Inventory</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Cotton yarn</small>
                                <strong>420 kg</strong>
                              </div>
                              <div>
                                <small>Packing boxes</small>
                                <span>Low stock</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Know what is available for production</h3>
                        <p>Track raw materials, packaging items and finished goods separately so your team knows what can be used, sold or reordered.</p>
                        <span className="bn">Reduce stoppages caused by missing materials.</span>
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Stock · Updated</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-party">
                                <span className="z-avatar av-amber">IT</span>
                                <div>
                                  <b>Iyer Textiles</b>
                                  <small>Purchase order · PO-219</small>
                                </div>
                              </div>
                              <span className="z-tag chip-green">Received</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Status</small>
                                <strong>Received</strong>
                              </div>
                              <div>
                                <small>Stock</small>
                                <span>Updated</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Keep supplier buying organised</h3>
                        <p>Request supplier quotes, raise purchase orders, record bills and update stock when materials are received.</p>
                        <span className="bn">Create a clearer trail from supplier request to material receipt.</span>
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>See the numbers behind every sale</h3>
                        <p>Review purchase costs, margins, input credit, GST and e-way bill information before goods move out.</p>
                        <span className="bn">Make margin and dispatch decisions with more confidence.</span>
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Outward e-way bill · Generated</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Before dispatch</b>
                              </div>
                              <span className="z-tag chip-blue">Compliance</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Purchase cost</small>
                                <strong>₹2,91,500</strong>
                              </div>
                              <div>
                                <small>GST credit</small>
                                <span>₹31,400</span>
                              </div>
                            </div>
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
              <section className="fb sec-teal" id="s-services" aria-labelledby="h-services">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">04 · SERVICES & FREELANCERS</span>
                      <h2 id="h-services">Look professional from the first quote.</h2>
                    </div>
                    <p>Create clear estimates, invoice completed work and follow up on payments without paperwork taking over your day.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Hosting (1 year) · ₹6,000</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Quotation</b>
                              </div>
                              <span className="z-tag chip-blue">Sent</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Website design</small>
                                <strong>₹46,000</strong>
                              </div>
                              <div>
                                <small>Hosting</small>
                                <span>₹6,000</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Send a clear quote quickly</h3>
                        <p>Create polished quotations with services, quantities, fees, taxes, timelines and payment terms.</p>
                        <span className="bn">Make a professional first impression and reduce back-and-forth.</span>
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Accepted quote → Tax invoice</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Accepted quote</b>
                              </div>
                              <span className="z-tag chip-green">Approved</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Next step</small>
                                <strong>Tax invoice</strong>
                              </div>
                              <div>
                                <small>Details</small>
                                <span>Auto-filled</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "100%" }} className="bar-green" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Turn approved work into an invoice</h3>
                        <p>Convert the accepted quote into an invoice while keeping the client, work details and agreed amount connected.</p>
                        <span className="bn">Bill sooner without rebuilding the document from scratch.</span>
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>See what is still due</h3>
                        <p>Track sent, paid, partially paid and overdue invoices, then share statements when a client needs a reminder.</p>
                        <span className="bn">Improve cash flow without awkward manual tracking.</span>
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Statement · Ready to share</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Invoice #INV-2051</b>
                              </div>
                              <span className="z-tag chip-blue">Partially paid</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Balance due</small>
                                <strong>₹54,280</strong>
                              </div>
                              <div>
                                <small>Statement</small>
                                <span>Ready to share</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                  <footer className="spf">
                    <span>Best for consultants, agencies, designers, contractors and independent professionals.</span>
                    <button className="btn wh sm" onClick={() => onNavigate("Product", "accounting")}>
                      See services benefits →
                    </button>
                  </footer>
                </div>
              </section>

              {/* 05 · Business Owners (Light Theme) */}
              <section className="fb sec-mist" id="s-businessowners" aria-labelledby="h-businessowners">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">05 · BUSINESS OWNERS</span>
                      <h2 id="h-businessowners">See the business before making the next decision.</h2>
                    </div>
                    <p>Bring sales, purchases, tax, stock, cash and profit into one clear view so you can act without waiting for month-end.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>GST ₹16,800 · Stock ₹9,24,500</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Financial overview</b>
                              </div>
                              <span className="z-tag chip-green">Real-time</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Sales</small>
                                <strong>₹4,82,000</strong>
                              </div>
                              <div>
                                <small>Net profit</small>
                                <span>₹1,82,400</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>See the numbers that matter</h3>
                        <p>Review sales, purchases, profit, GST, customer dues and stock value from one owner-friendly dashboard.</p>
                        <span className="bn">Spend less time collecting updates from different people.</span>
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Purchase team · Owner</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Staff access roles</b>
                              </div>
                              <span className="z-tag chip-blue">3 Active</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Billing team</small>
                                <strong>Invoices</strong>
                              </div>
                              <div>
                                <small>Owner</small>
                                <span>Full reports</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Give your team the right access</h3>
                        <p>Let staff handle daily billing and purchases while you retain visibility over sensitive reports and business numbers.</p>
                        <span className="bn">Delegate work without losing control.</span>
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>Plan with real numbers</h3>
                        <p>Use current cash, profit, stock and dues information to decide what to reorder, collect, spend or improve next.</p>
                        <span className="bn">Replace delayed updates with practical daily decisions.</span>
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>6-month trend</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Profit this month</b>
                              </div>
                              <span className="z-tag chip-green">Nov 2026</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Net profit</small>
                                <strong>₹1,82,400</strong>
                              </div>
                              <div className="z-spark" aria-hidden="true">
                                <i style={{ height: "35%" }} />
                                <i style={{ height: "50%" }} />
                                <i style={{ height: "42%" }} />
                                <i style={{ height: "90%", opacity: 1 }} />
                                <i style={{ height: "58%" }} />
                                <i style={{ height: "70%" }} />
                              </div>
                            </div>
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
      </div>

      <TerracottaCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
