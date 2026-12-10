"use client";

import React, { useState, useEffect } from "react";
import TerracottaCtaBanner from "../TerracottaCtaBanner";
import ProductInteractiveHero from "../ProductInteractiveHero";

interface ProductHubViewProps {
  onNavigate: (page: string, sec?: string) => void;
  activeSec: string;
}

interface SubTile {
  label: string;
  icon: React.ReactNode;
}

function SubFeatureTiles({ items }: { items: SubTile[] }) {
  return (
    <div className="z-tiles" aria-label="Related capabilities">
      {items.map((item) => (
        <div className="z-tile" key={item.label}>
          <span className="z-tile-box" aria-hidden="true">
            {item.icon}
          </span>
          <span className="z-tile-lbl">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

const IcoDoc = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v4h4M9 12h6M9 16h4" />
  </svg>
);

const IcoQuote = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <path d="M8 9h8M8 13h5M8 17h3" />
  </svg>
);

const IcoZap = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M13 3L5 14h6l-1 7 8-11h-6z" />
  </svg>
);

const IcoShield = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const IcoRupee = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6" />
  </svg>
);

const IcoTruck = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" />
    <circle cx="7.5" cy="18" r="1.5" />
    <circle cx="17.5" cy="18" r="1.5" />
  </svg>
);

const IcoQr = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <rect x="4" y="4" width="6" height="6" rx="1" />
    <rect x="14" y="4" width="6" height="6" rx="1" />
    <rect x="4" y="14" width="6" height="6" rx="1" />
    <path d="M14 14h2v2h-2zM18 14h2v6h-6v-2" />
  </svg>
);

const IcoCart = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M3 4h3l2 11h10l2-8H7" />
    <circle cx="10" cy="19" r="1.5" />
    <circle cx="17" cy="19" r="1.5" />
  </svg>
);

const IcoBox = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M3 7l9-4 9 4v10l-9 4-9-4z" />
    <path d="M3 7l9 4 9-4M12 11v10" />
  </svg>
);

const IcoBars = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />
  </svg>
);

const IcoClock = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const IcoUser = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 19c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5" />
  </svg>
);

const IcoCheck = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 12.5l2.5 2.5 4.5-5" />
  </svg>
);

export default function ProductHubView({ onNavigate, activeSec }: ProductHubViewProps) {
  const [activeTab, setActiveTab] = useState<string>(() =>
    activeSec && activeSec !== "features" ? activeSec : "invoicing"
  );
  const [quoteConverted, setQuoteConverted] = useState(false);
  const [ewayShared, setEwayShared] = useState(false);
  const [poRaised, setPoRaised] = useState(false);
  const isManualScrollingRef = React.useRef<boolean>(Boolean(activeSec));

  useEffect(() => {
    if (activeSec) {
      setActiveTab(activeSec === "features" ? "invoicing" : activeSec);
      const el =
        document.getElementById(`f-${activeSec}`) ||
        document.getElementById(activeSec);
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
    const sectionIds = ["invoicing", "gst", "eway", "einvoice", "purchases", "inventory", "accounting"];
    let ticking = false;

    const updateActiveTab = () => {
      if (isManualScrollingRef.current) return;
      const triggerY = Math.round(window.innerHeight * 0.42);
      let nextActive = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(`f-${id}`);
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
    const target = document.getElementById(`f-${id}`);
    if (target) {
      isManualScrollingRef.current = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        isManualScrollingRef.current = false;
      }, 750);
      if (window.history.replaceState) {
        window.history.replaceState(null, "", `/Product/${id}`);
      }
    }
  };

  const isDarkActive = activeTab === "accounting";

  return (
    <div className="product-hub-view">
      <ProductInteractiveHero />

      <div className="features-shell" id="features">
        <div className="container-x">
          <div className={`features-layout pl ${isDarkActive ? "dk" : ""}`}>
            {/* Sticky Navigation */}
            <aside className="sd">
              <b>All Features</b>
              <a
                href="#f-invoicing"
                className={activeTab === "invoicing" ? "on" : ""}
                onClick={(e) => handleTabClick("invoicing", e)}
              >
                <span className="ico">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <path d="M6 3h8l4 4v14H6z" />
                    <path d="M14 3v4h4M9 12h6M9 16h6" />
                  </svg>
                </span>
                <span>Invoicing & Quotations</span>
              </a>

              <a
                href="#f-gst"
                className={activeTab === "gst" ? "on" : ""}
                onClick={(e) => handleTabClick("gst", e)}
              >
                <span className="ico">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6" />
                  </svg>
                </span>
                <span>GST & Compliance</span>
              </a>

              <a
                href="#f-eway"
                className={activeTab === "eway" ? "on" : ""}
                onClick={(e) => handleTabClick("eway", e)}
              >
                <span className="ico">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <path d="M13 3L5 14h6l-1 7 8-11h-6z" />
                  </svg>
                </span>
                <span>E-way Bills</span>
              </a>

              <a
                href="#f-einvoice"
                className={activeTab === "einvoice" ? "on" : ""}
                onClick={(e) => handleTabClick("einvoice", e)}
              >
                <span className="ico">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <span>E-Invoice</span>
              </a>

              <a
                href="#f-purchases"
                className={activeTab === "purchases" ? "on" : ""}
                onClick={(e) => handleTabClick("purchases", e)}
              >
                <span className="ico">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <path d="M3 4h3l2 11h10l2-8H7" />
                    <circle cx="10" cy="19" r="1.5" />
                    <circle cx="17" cy="19" r="1.5" />
                  </svg>
                </span>
                <span>Purchases & Payments</span>
              </a>

              <a
                href="#f-inventory"
                className={activeTab === "inventory" ? "on" : ""}
                onClick={(e) => handleTabClick("inventory", e)}
              >
                <span className="ico">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <path d="M3 7l9-4 9 4v10l-9 4-9-4z" />
                    <path d="M3 7l9 4 9-4M12 11v10" />
                  </svg>
                </span>
                <span>Inventory</span>
              </a>

              <a
                href="#f-accounting"
                className={activeTab === "accounting" ? "on" : ""}
                onClick={(e) => handleTabClick("accounting", e)}
              >
                <span className="ico">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8" />
                  </svg>
                </span>
                <span>Accounting & Reports</span>
              </a>
            </aside>

            {/* Main Content Area: 7 Full-Screen Showcase Sections */}
            <div className="mn">
              {/* 01 · Invoicing & Quotations */}
              <section className="fb sec-mist" id="f-invoicing" aria-labelledby="h-invoicing">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">01 · INVOICING & QUOTATIONS</span>
                      <h2 id="h-invoicing">Sell without the paperwork.</h2>
                    </div>
                    <p>Create the document, share it and keep payment status in the same flow.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>INV-1041 · ₹18,400</span>
                            <div className="z-spark">
                              <i style={{ height: "45%" }} />
                              <i style={{ height: "75%" }} />
                              <i style={{ height: "60%" }} />
                            </div>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-party">
                                <span className="z-avatar av-blue">ST</span>
                                <div>
                                  <b>Sharma Traders</b>
                                  <small>Tax Invoice · INV-1042</small>
                                </div>
                              </div>
                              <span className="z-tag chip-blue">Ready to send</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Total</small>
                                <strong>₹24,080</strong>
                              </div>
                              <div>
                                <small>CGST + SGST</small>
                                <span>₹2,580</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>GST invoices, ready to send</h3>
                        <p>Create polished invoices with automatic tax calculation, saved products and reusable templates.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Invoice", icon: IcoDoc },
                            { label: "Tax Calc", icon: IcoRupee },
                            { label: "Templates", icon: IcoQuote },
                            { label: "Share", icon: IcoZap },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>QT-217 · 9 items</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-party">
                                <span className="z-avatar av-green">PH</span>
                                <div>
                                  <b>Patel Hardware</b>
                                  <small>{quoteConverted ? "Invoice #INV-1049" : "Quotation #QT-218"}</small>
                                </div>
                              </div>
                              <span className="z-tag chip-green">
                                {quoteConverted ? "Converted" : "Accepted"}
                              </span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Total (14 items)</small>
                                <strong>₹61,400</strong>
                              </div>
                              <button
                                type="button"
                                className="ab"
                                onClick={() => setQuoteConverted((prev) => !prev)}
                              >
                                {quoteConverted ? "Converted to INV-1049" : "Convert to invoice"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Quote to invoice in one click</h3>
                        <p>Convert an accepted quotation into an invoice without retyping customer or item details.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Quotation", icon: IcoQuote },
                            { label: "Convert", icon: IcoZap },
                            { label: "Invoice", icon: IcoDoc },
                            { label: "E-invoice", icon: IcoQr },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>Share, collect and follow up</h3>
                        <p>Send invoices anywhere and track paid, pending, overdue and returned transactions.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Paid", icon: IcoCheck },
                            { label: "Pending", icon: IcoClock },
                            { label: "Follow-up", icon: IcoZap },
                            { label: "E-way", icon: IcoTruck },
                          ]}
                        />
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>12 paid · 3 pending · 1 overdue</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Collections</b>
                              </div>
                              <span className="z-tag chip-green">12 Paid · 1 Overdue</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Collected today</small>
                                <strong>₹1,24,800</strong>
                              </div>
                              <div>
                                <small>Balance due</small>
                                <span>₹42,600</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "74%" }} className="bar-green" />
                              <span style={{ width: "18%" }} className="bar-amber" />
                              <span style={{ width: "8%" }} className="bar-red" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </section>

              {/* 02 · GST & Compliance */}
              <section className="fb sec-teal" id="f-gst" aria-labelledby="h-gst">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">02 · GST & COMPLIANCE</span>
                      <h2 id="h-gst">Stay ready for every filing.</h2>
                    </div>
                    <p>Know what you owe, what you can claim and what needs attention before filing.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Maharashtra → Maharashtra</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Tax calculation</b>
                              </div>
                              <span className="z-tag chip-blue">CGST + SGST</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>GST (12%)</small>
                                <strong>₹2,580</strong>
                              </div>
                              <div>
                                <small>Taxable value</small>
                                <span>₹21,500</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Automatic GST calculation</h3>
                        <p>Apply the right CGST, SGST or IGST using the transaction details.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "CGST", icon: IcoRupee },
                            { label: "SGST", icon: IcoRupee },
                            { label: "IGST", icon: IcoShield },
                            { label: "HSN/SAC", icon: IcoDoc },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>24 purchase bills</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Input credit captured</b>
                              </div>
                              <span className="z-tag chip-green">Claimable</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Total ITC</small>
                                <strong>₹31,400</strong>
                              </div>
                              <div>
                                <small>Available</small>
                                <span>₹18,600</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "60%" }} className="bar-green" />
                              <span style={{ width: "40%" }} className="bar-muted" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Input credit, captured</h3>
                        <p>See claimable GST from purchase bills in one place.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Purchase ITC", icon: IcoCart },
                            { label: "Claimable", icon: IcoCheck },
                            { label: "Offset", icon: IcoRupee },
                            { label: "Ledger", icon: IcoBars },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>GST summary and readiness</h3>
                        <p>Review output tax, input credit, net payable and return status before filing.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "GSTR-1", icon: IcoCheck },
                            { label: "GSTR-3B", icon: IcoClock },
                            { label: "Summary", icon: IcoBars },
                            { label: "Filing", icon: IcoShield },
                          ]}
                        />
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Output ₹48,200 · Input ₹31,400</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>GST summary</b>
                              </div>
                              <span className="z-tag chip-green">GSTR-1 Ready</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Net payable</small>
                                <strong>₹16,800</strong>
                              </div>
                              <div>
                                <small>GSTR-3B</small>
                                <span>In review</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "65%" }} className="bar-blue" />
                              <span style={{ width: "35%" }} className="bar-green" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </section>

              {/* 03 · E-way Bills */}
              <section className="fb sec-mist" id="f-eway" aria-labelledby="h-eway">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">03 · E-WAY BILLS</span>
                      <h2 id="h-eway">Move goods without retyping.</h2>
                    </div>
                    <p>Start with the invoice, add the vehicle and keep the consignment record current.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>INV-2041 · 148 km</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>E-way bill</b>
                              </div>
                              <span className="z-tag chip-green">Generated</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Consignment</small>
                                <strong>₹84,500</strong>
                              </div>
                              <button
                                type="button"
                                className="ab"
                                onClick={() => setEwayShared((prev) => !prev)}
                              >
                                {ewayShared ? "Shared with driver" : "Share with driver"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Create from the invoice</h3>
                        <p>Generate an e-way bill with invoice and consignment details already filled in.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "E-way Bill", icon: IcoTruck },
                            { label: "Invoice", icon: IcoDoc },
                            { label: "Distance", icon: IcoZap },
                            { label: "Share", icon: IcoCheck },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Road · 148 km</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-party">
                                <span className="z-avatar av-blue">SL</span>
                                <div>
                                  <b>Shree Logistics</b>
                                  <small>Transport details</small>
                                </div>
                              </div>
                              <span className="z-tag chip-blue">Valid · 1 day</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Vehicle</small>
                                <strong>MH 12 AB 1234</strong>
                              </div>
                              <div>
                                <small>Mode</small>
                                <span>Road · 148 km</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Transport details in sync</h3>
                        <p>Manage transporter, vehicle, distance and movement updates in one record.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Transporter", icon: IcoUser },
                            { label: "Vehicle", icon: IcoTruck },
                            { label: "Road", icon: IcoZap },
                            { label: "Validity", icon: IcoClock },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>Track validity before expiry</h3>
                        <p>See active, extended and expiring consignments before action is needed.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Active", icon: IcoCheck },
                            { label: "Extended", icon: IcoZap },
                            { label: "Expiring", icon: IcoClock },
                            { label: "Alerts", icon: IcoShield },
                          ]}
                        />
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>EWB · INV-1040 · Extended</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Consignments</b>
                              </div>
                              <span className="z-tag chip-red">2 need attention</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>EWB · INV-1042</small>
                                <strong>Active</strong>
                              </div>
                              <div>
                                <small>EWB · INV-1037</small>
                                <span>Expires today</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "55%" }} className="bar-green" />
                              <span style={{ width: "25%" }} className="bar-blue" />
                              <span style={{ width: "20%" }} className="bar-red" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </section>

              {/* 04 · E-Invoice */}
              <section className="fb sec-teal" id="f-einvoice" aria-labelledby="h-einvoice">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">04 · E-INVOICE</span>
                      <h2 id="h-einvoice">Generate with confidence.</h2>
                    </div>
                    <p>Check the data before submission and keep every IRN, QR code and status attached.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Ack 112410087431</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>E-invoice · INV-1042</b>
                              </div>
                              <span className="z-tag chip-green">IRN generated</span>
                            </div>
                            <div className="qrw">
                              <svg viewBox="0 0 21 21" width="52" height="52" style={{ flex: "none", background: "#fff", border: "1px solid #D5DEEC", borderRadius: 8, padding: 4 }}>
                                <g fill="#0F2B5E">
                                  <rect x="0" y="7" width="1" height="1"/><rect x="0" y="10" width="1" height="1"/><rect x="0" y="12" width="1" height="1"/>
                                  <rect x="1" y="7" width="1" height="1"/><rect x="1" y="11" width="1" height="1"/><rect x="1" y="12" width="1" height="1"/>
                                  <rect x="3" y="9" width="1" height="1"/><rect x="3" y="10" width="1" height="1"/><rect x="4" y="9" width="1" height="1"/>
                                  <rect x="4" y="11" width="1" height="1"/><rect x="5" y="7" width="1" height="1"/><rect x="5" y="10" width="1" height="1"/>
                                  <rect x="5" y="12" width="1" height="1"/><rect x="6" y="7" width="1" height="1"/><rect x="6" y="11" width="1" height="1"/>
                                  <rect x="6" y="12" width="1" height="1"/><rect x="8" y="0" width="1" height="1"/><rect x="8" y="4" width="1" height="1"/>
                                  <rect x="8" y="5" width="1" height="1"/><rect x="8" y="9" width="1" height="1"/><rect x="8" y="10" width="1" height="1"/>
                                  <rect x="8" y="14" width="1" height="1"/><rect x="8" y="15" width="1" height="1"/><rect x="8" y="19" width="1" height="1"/>
                                  <rect x="8" y="20" width="1" height="1"/><rect x="9" y="1" width="1" height="1"/><rect x="9" y="4" width="1" height="1"/>
                                  <rect x="9" y="6" width="1" height="1"/><rect x="9" y="9" width="1" height="1"/><rect x="9" y="11" width="1" height="1"/>
                                  <rect x="9" y="14" width="1" height="1"/><rect x="9" y="16" width="1" height="1"/><rect x="9" y="19" width="1" height="1"/>
                                  <rect x="10" y="0" width="1" height="1"/><rect x="10" y="2" width="1" height="1"/><rect x="10" y="5" width="1" height="1"/>
                                  <rect x="10" y="7" width="1" height="1"/><rect x="10" y="10" width="1" height="1"/><rect x="10" y="12" width="1" height="1"/>
                                  <rect x="10" y="15" width="1" height="1"/><rect x="10" y="17" width="1" height="1"/><rect x="10" y="20" width="1" height="1"/>
                                  <rect x="11" y="1" width="1" height="1"/><rect x="11" y="2" width="1" height="1"/><rect x="11" y="6" width="1" height="1"/>
                                  <rect x="11" y="7" width="1" height="1"/><rect x="11" y="11" width="1" height="1"/><rect x="11" y="12" width="1" height="1"/>
                                  <rect x="11" y="16" width="1" height="1"/><rect x="11" y="17" width="1" height="1"/><rect x="13" y="0" width="1" height="1"/>
                                  <rect x="13" y="4" width="1" height="1"/><rect x="13" y="5" width="1" height="1"/><rect x="13" y="9" width="1" height="1"/>
                                  <rect x="13" y="10" width="1" height="1"/><rect x="13" y="14" width="1" height="1"/><rect x="13" y="15" width="1" height="1"/>
                                  <rect x="13" y="19" width="1" height="1"/><rect x="13" y="20" width="1" height="1"/><rect x="14" y="9" width="1" height="1"/>
                                  <rect x="14" y="11" width="1" height="1"/><rect x="14" y="14" width="1" height="1"/><rect x="14" y="16" width="1" height="1"/>
                                  <rect x="14" y="19" width="1" height="1"/><rect x="15" y="7" width="1" height="1"/><rect x="15" y="10" width="1" height="1"/>
                                  <rect x="15" y="12" width="1" height="1"/><rect x="15" y="15" width="1" height="1"/><rect x="15" y="17" width="1" height="1"/>
                                  <rect x="15" y="20" width="1" height="1"/><rect x="16" y="7" width="1" height="1"/><rect x="16" y="11" width="1" height="1"/>
                                  <rect x="16" y="12" width="1" height="1"/><rect x="16" y="16" width="1" height="1"/><rect x="16" y="17" width="1" height="1"/>
                                  <rect x="18" y="9" width="1" height="1"/><rect x="18" y="10" width="1" height="1"/><rect x="18" y="14" width="1" height="1"/>
                                  <rect x="18" y="15" width="1" height="1"/><rect x="18" y="19" width="1" height="1"/><rect x="18" y="20" width="1" height="1"/>
                                  <rect x="19" y="9" width="1" height="1"/><rect x="19" y="11" width="1" height="1"/><rect x="19" y="14" width="1" height="1"/>
                                  <rect x="19" y="16" width="1" height="1"/><rect x="19" y="19" width="1" height="1"/>
                                  <rect x="20" y="7" width="1" height="1"/><rect x="20" y="10" width="1" height="1"/><rect x="20" y="12" width="1" height="1"/>
                                  <rect x="20" y="15" width="1" height="1"/><rect x="20" y="17" width="1" height="1"/><rect x="20" y="20" width="1" height="1"/>
                                  <path d="M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2z" fillRule="evenodd" />
                                </g>
                              </svg>
                              <div>
                                <small>IRN</small>
                                <b className="mono" style={{ display: "block", margin: "2px 0" }}>9f3a6c1e…b7d204c1</b>
                                <small>QR code · Print ready</small>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>IRN and QR, together</h3>
                        <p>Generate the IRN and print-ready QR code from the invoice.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "IRN", icon: IcoShield },
                            { label: "QR Code", icon: IcoQr },
                            { label: "Ack No.", icon: IcoDoc },
                            { label: "Print", icon: IcoQuote },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Place of supply · Matched</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Pre-submission checks</b>
                              </div>
                              <span className="z-tag chip-green">Ready</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Buyer GSTIN</small>
                                <strong>Valid</strong>
                              </div>
                              <div>
                                <small>Tax split</small>
                                <span>IGST · HSN OK</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Validate before you send</h3>
                        <p>Check GSTIN, HSN/SAC, place of supply and tax split before submission.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "GSTIN", icon: IcoCheck },
                            { label: "HSN/SAC", icon: IcoDoc },
                            { label: "Supply", icon: IcoTruck },
                            { label: "Tax Split", icon: IcoRupee },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>Status and corrections</h3>
                        <p>Track issued, queued and cancelled e-invoices in one list.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Issued", icon: IcoCheck },
                            { label: "Queued", icon: IcoClock },
                            { label: "Cancelled", icon: IcoDoc },
                            { label: "Sync", icon: IcoZap },
                          ]}
                        />
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>INV-1039 · Iyer Textiles · Cancelled</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-party">
                                <span className="z-avatar av-blue">ST</span>
                                <div>
                                  <b>Sharma Traders</b>
                                  <small>INV-1042</small>
                                </div>
                              </div>
                              <span className="z-tag chip-green">IRN issued</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Patel Hardware</small>
                                <span>INV-1043 · Queued</span>
                              </div>
                              <div>
                                <small>Updated</small>
                                <strong>Just now</strong>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </section>

              {/* 05 · Purchases & Payments */}
              <section className="fb sec-mist" id="f-purchases" aria-labelledby="h-purchases">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">05 · PURCHASES & PAYMENTS</span>
                      <h2 id="h-purchases">Keep buying connected.</h2>
                    </div>
                    <p>Move from supplier request to vendor bill while purchases, stock and dues stay linked.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Supplier A ₹420 · Supplier C ₹418</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>RFQ-218 · Cotton yarn</b>
                              </div>
                              <span className="z-tag chip-green">Best match</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Supplier B</small>
                                <strong>₹405/kg</strong>
                              </div>
                              <div>
                                <small>Savings</small>
                                <span>₹15/kg</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "68%" }} className="bar-green" />
                              <span style={{ width: "32%" }} className="bar-muted" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Ask, compare and choose</h3>
                        <p>Collect supplier quotes and select the right price before ordering.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "RFQ", icon: IcoQuote },
                            { label: "Compare", icon: IcoBars },
                            { label: "Quotes", icon: IcoDoc },
                            { label: "Approve", icon: IcoCheck },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>RFQ → PO → GRN → Bill</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Purchase orders</b>
                              </div>
                              <span className="z-tag chip-blue">Vendor bill</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>PO-219</small>
                                <strong>Received</strong>
                              </div>
                              <div>
                                <small>PO-218 / PO-220</small>
                                <span>Sent · Overdue</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Bills update the business</h3>
                        <p>Connect purchase orders, vendor bills, stock and input credit.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "PO", icon: IcoCart },
                            { label: "GRN", icon: IcoBox },
                            { label: "Vendor Bill", icon: IcoDoc },
                            { label: "ITC", icon: IcoRupee },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>Know what you owe</h3>
                        <p>Track supplier balances, due dates and payment priorities.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Payables", icon: IcoRupee },
                            { label: "Due Dates", icon: IcoClock },
                            { label: "Vendors", icon: IcoUser },
                            { label: "Settle", icon: IcoCheck },
                          ]}
                        />
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Singh Agro ₹6,400 · Patel ₹0</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-party">
                                <span className="z-avatar av-amber">IT</span>
                                <div>
                                  <b>Iyer Textiles</b>
                                  <small>₹18,200 due</small>
                                </div>
                              </div>
                              <span className="z-tag chip-amber">Due this week</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Total due</small>
                                <strong>₹24,600</strong>
                              </div>
                              <div>
                                <small>Singh Agro</small>
                                <span>₹6,400 due</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </section>

              {/* 06 · Inventory */}
              <section className="fb sec-teal" id="f-inventory" aria-labelledby="h-inventory">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">06 · INVENTORY</span>
                      <h2 id="h-inventory">Know what is on the shelf.</h2>
                    </div>
                    <p>Add products once, let purchases and sales update stock, and keep your inventory value visible.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>+20 purchase · −12 sold</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Cotton shirts</b>
                              </div>
                              <span className="z-tag chip-green">In stock</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Current balance</small>
                                <strong>156 units</strong>
                              </div>
                              <div>
                                <small>Net change</small>
                                <span>+20 / −12</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "78%" }} className="bar-green" />
                              <span style={{ width: "22%" }} className="bar-blue" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Add products once. Track every movement.</h3>
                        <p>Stock goes up on purchases and down on sales, with products, units and tax rates stored together.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Products", icon: IcoBox },
                            { label: "Stock In", icon: IcoCart },
                            { label: "Stock Out", icon: IcoDoc },
                            { label: "Units", icon: IcoBars },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Returns · ₹38,300</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Stock value</b>
                              </div>
                              <span className="z-tag chip-blue">Returns synced</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Total value</small>
                                <strong>₹9,24,500</strong>
                              </div>
                              <div>
                                <small>Available</small>
                                <span>₹8,86,200</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Handle returns and see stock value</h3>
                        <p>Record sales or purchase returns and understand the value of the stock you hold.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Valuation", icon: IcoRupee },
                            { label: "Available", icon: IcoBox },
                            { label: "Sales Ret.", icon: IcoDoc },
                            { label: "Purch Ret.", icon: IcoCart },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>Reorder before the shelf is empty</h3>
                        <p>Set low-stock thresholds, receive alerts and raise purchase orders when needed.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Thresholds", icon: IcoBars },
                            { label: "Alerts", icon: IcoClock },
                            { label: "Reorder", icon: IcoZap },
                            { label: "PO", icon: IcoCart },
                          ]}
                        />
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Leather belts · 7 left</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Reorder alerts</b>
                              </div>
                              <span className="z-tag chip-red">Low stock</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Canvas shoes</small>
                                <strong>12 left</strong>
                              </div>
                              <button
                                type="button"
                                className="ab"
                                onClick={() => setPoRaised((prev) => !prev)}
                              >
                                {poRaised ? "PO-312 Raised" : "Raise purchase order"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </section>

              {/* 07 · Accounting & Reports */}
              <section className="fb sec-mist" id="f-accounting" aria-labelledby="h-accounting">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">07 · ACCOUNTING & REPORTS</span>
                      <h2 id="h-accounting">Turn transactions into decisions.</h2>
                    </div>
                    <p>See profit, cash and balances in plain language, ready to share with your CA.</p>
                  </header>
                  <div className="fgrid">
                    <article className="fc c1">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Purchases ₹2,51,300 · Exp ₹48,300</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Profit & Loss</b>
                              </div>
                              <span className="z-tag chip-green">Healthy margin</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Net profit</small>
                                <strong>₹1,82,400</strong>
                              </div>
                              <div>
                                <small>Sales</small>
                                <span>₹4,82,000</span>
                              </div>
                            </div>
                            <div className="z-bars" aria-hidden="true">
                              <span style={{ width: "62%" }} className="bar-green" />
                              <span style={{ width: "38%" }} className="bar-blue" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Profit and loss, plainly</h3>
                        <p>See sales, purchases, expenses and net profit for any period.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "P&L", icon: IcoBars },
                            { label: "Sales", icon: IcoRupee },
                            { label: "Expenses", icon: IcoDoc },
                            { label: "Margin", icon: IcoCheck },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c2">
                      <div className="z-panel">
                        <div className="z-stack">
                          <div className="z-card-back" aria-hidden="true">
                            <span>Opening ₹82,000</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Cash book</b>
                              </div>
                              <span className="z-tag chip-blue">Today</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Closing balance</small>
                                <strong>₹1,30,100</strong>
                              </div>
                              <div>
                                <small>In / Out</small>
                                <span>+₹1,12,400 / −₹64,300</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ft2">
                        <h3>Cash that stays in step</h3>
                        <p>Follow receipts, payments and running balances day by day.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Cash Book", icon: IcoRupee },
                            { label: "Receipts", icon: IcoCheck },
                            { label: "Payments", icon: IcoCart },
                            { label: "Balance", icon: IcoBars },
                          ]}
                        />
                      </div>
                    </article>

                    <article className="fc c3">
                      <div className="ft2">
                        <h3>Books your CA can use</h3>
                        <p>Keep balance sheet, ledger history, exports and accountant access organised.</p>
                        <SubFeatureTiles
                          items={[
                            { label: "Balance Sheet", icon: IcoDoc },
                            { label: "Ledger", icon: IcoBars },
                            { label: "Exports", icon: IcoZap },
                            { label: "CA Access", icon: IcoUser },
                          ]}
                        />
                      </div>
                      <div className="z-panel">
                        <div className="z-stack z-offset-wide">
                          <div className="z-card-back" aria-hidden="true">
                            <span>1,248 ledger entries</span>
                          </div>
                          <div className="z-card-main">
                            <div className="z-card-top">
                              <div className="z-head-line">
                                <b>Accountant ready</b>
                              </div>
                              <span className="z-tag chip-green">CA access · Enabled</span>
                            </div>
                            <div className="z-metrics">
                              <div>
                                <small>Balance sheet</small>
                                <strong>Updated today</strong>
                              </div>
                              <div>
                                <small>Statements</small>
                                <span>Export ready</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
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
