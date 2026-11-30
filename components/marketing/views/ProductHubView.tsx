"use client";

import React, { useState, useEffect } from "react";
import TerracottaCtaBanner from "../TerracottaCtaBanner";
import ProductInteractiveHero from "../ProductInteractiveHero";

interface ProductHubViewProps {
  onNavigate: (page: string, sec?: string) => void;
  activeSec: string;
}

export default function ProductHubView({ onNavigate, activeSec }: ProductHubViewProps) {
  const [activeTab, setActiveTab] = useState<string>("invoicing");

  useEffect(() => {
    if (activeSec) {
      setActiveTab(activeSec);
      const el = document.getElementById(`f-${activeSec}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [activeSec]);

  useEffect(() => {
    const sectionIds = ["invoicing", "gst", "eway", "einvoice", "purchases", "inventory", "accounting"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("f-", "");
            setActiveTab(id);
          }
        });
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: 0.1 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(`f-${id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleTabClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(id);
    const target = document.getElementById(`f-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.history.replaceState) {
        window.history.replaceState(null, "", `#/Product#f-${id}`);
      }
    }
  };

  const isDarkActive = ["gst", "einvoice", "inventory"].includes(activeTab);

  return (
    <div className="product-hub-view">
      <ProductInteractiveHero />

      <div className="features-shell" id="features">
        <div className={`lay pl ${isDarkActive ? "dk" : ""}`}>
          {/* Unboxed Clean Sticky Navigation */}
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
            <section className="fb lt" id="f-invoicing" aria-labelledby="h-invoicing">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>01 · INVOICING & QUOTATIONS</span>
                    <h2 id="h-invoicing">Sell without the paperwork.</h2>
                  </div>
                  <p>Create the document, share it and keep payment status in the same flow.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>Tax Invoice · INV-1042</b>
                          <span className="chip b">Ready to send</span>
                        </div>
                        <div className="r"><span>Customer</span><b>Sharma Traders</b></div>
                        <div className="r"><span>Subtotal</span><b>₹21,500</b></div>
                        <div className="r"><span>CGST + SGST</span><b>₹2,580</b></div>
                        <div className="r t"><span>Total</span><b>₹24,080</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>GST invoices, ready to send</h3>
                      <p>Create polished invoices with automatic tax calculation, saved products and reusable templates.</p>
                      <div className="fc-badges">
                        <span>Automatic GST Calculation</span>
                        <span>Multi-Template PDF</span>
                        <span>Customer Auto-Fill</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c2">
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
                      <h3>Quote to invoice in one click</h3>
                      <p>Convert an accepted quotation into an invoice without retyping customer or item details.</p>
                      <div className="fc-badges">
                        <span>1-Click Conversion</span>
                        <span>Quote Versioning</span>
                        <span>Discount & Terms</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>Share, collect and follow up</h3>
                      <p>Send invoices anywhere and track paid, pending, overdue and returned transactions.</p>
                      <div className="fc-badges">
                        <span>WhatsApp & Email Sharing</span>
                        <span>Payment Links</span>
                        <span>Aging Balance Tracking</span>
                      </div>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="stt">
                          <div><small>Paid</small><b>12 invoices</b></div>
                          <div><small>Pending</small><b>3 invoices</b></div>
                          <div className="rd"><small>Overdue</small><b>1 invoice</b></div>
                        </div>
                        <div className="r"><span>Collected today</span><b>₹1,24,800</b></div>
                        <div className="r"><span>Balance due</span><b>₹42,600</b></div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* 02 · GST & Compliance */}
            <section className="fb dk" id="f-gst" aria-labelledby="h-gst">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>02 · GST & COMPLIANCE</span>
                    <h2 id="h-gst">Stay ready for every filing.</h2>
                  </div>
                  <p>Know what you owe, what you can claim and what needs attention before filing.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh"><b>Tax calculation</b></div>
                        <div className="r"><span>Buyer state</span><b>Maharashtra</b></div>
                        <div className="r"><span>Seller state</span><b>Maharashtra</b></div>
                        <div className="r"><span>Tax type</span><b>CGST + SGST</b></div>
                        <div className="r"><span>Taxable value</span><b>₹21,500</b></div>
                        <div className="r t"><span>GST</span><b>₹2,580</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Automatic GST calculation</h3>
                      <p>Apply the right CGST, SGST or IGST using the transaction details.</p>
                      <div className="fc-badges">
                        <span>Intra / Inter-State Rules</span>
                        <span>HSN / SAC Rate Lookup</span>
                        <span>Reverse Charge Mechanism</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh"><b>Input credit captured</b></div>
                        <span className="bg">₹31,400</span>
                        <div className="r"><span>From purchase bills</span><b>24</b></div>
                        <div className="r"><span>Used this period</span><b>₹12,800</b></div>
                        <div className="r t"><span>Available credit</span><b>₹18,600</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Input credit, captured</h3>
                      <p>See claimable GST from purchase bills in one place.</p>
                      <div className="fc-badges">
                        <span>GSTR-2B Matching</span>
                        <span>Eligible vs Ineligible ITC</span>
                        <span>Reconciliation Reports</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>GST summary and readiness</h3>
                      <p>Review output tax, input credit, net payable and return status before filing.</p>
                      <div className="fc-badges">
                        <span>GSTR-1 & 3B Ready</span>
                        <span>JSON / Excel Export</span>
                        <span>Audit Log Protection</span>
                      </div>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="two">
                          <div>
                            <div className="r"><span>Output tax</span><b>₹48,200</b></div>
                            <div className="r"><span>Input credit</span><b>₹31,400</b></div>
                            <div className="r t"><span>Net payable</span><b>₹16,800</b></div>
                          </div>
                          <div className="side">
                            <div className="r"><span>GSTR-1</span><span className="chip">Ready</span></div>
                            <div className="r"><span>GSTR-3B</span><span className="chip b">In review</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* 03 · E-way Bills */}
            <section className="fb lt" id="f-eway" aria-labelledby="h-eway">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>03 · E-WAY BILLS</span>
                    <h2 id="h-eway">Move goods without retyping.</h2>
                  </div>
                  <p>Start with the invoice, add the vehicle and keep the consignment record current.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh"><b>E-way bill</b><span className="chip">Generated</span></div>
                        <div className="r"><span>Invoice</span><b>INV-1042</b></div>
                        <div className="r"><span>Consignment value</span><b>₹84,500</b></div>
                        <div className="r"><span>Distance</span><b>148 km</b></div>
                        <span className="ab">Share with driver</span>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Create from the invoice</h3>
                      <p>Generate an e-way bill with invoice and consignment details already filled in.</p>
                      <div className="fc-badges">
                        <span>Direct Invoice Linking</span>
                        <span>NIC Portal Sync</span>
                        <span>Driver WhatsApp Share</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh"><b>Transport details</b></div>
                        <div className="r"><span>Transporter</span><b>Shree Logistics</b></div>
                        <div className="r"><span>Vehicle</span><b>MH 12 AB 1234</b></div>
                        <div className="r"><span>Distance</span><b>148 km</b></div>
                        <div className="r"><span>Transport mode</span><b>Road</b></div>
                        <div className="r"><span>Valid for</span><b>1 day</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Transport details in sync</h3>
                      <p>Manage transporter, vehicle, distance and movement updates in one record.</p>
                      <div className="fc-badges">
                        <span>Part-B Vehicle Updates</span>
                        <span>Distance Auto-Calculation</span>
                        <span>Transporter ID Linking</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>Track validity before expiry</h3>
                      <p>See active, extended and expiring consignments before action is needed.</p>
                      <div className="fc-badges">
                        <span>Live Expiry Warnings</span>
                        <span>1-Click Validity Extension</span>
                        <span>Consignment Archive</span>
                      </div>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="r"><span>EWB · INV-1042</span><span className="chip">Active</span></div>
                        <div className="r"><span>EWB · INV-1040</span><span className="chip b">Extended</span></div>
                        <div className="r"><span>EWB · INV-1037</span><span className="chip r">Expires today</span></div>
                        <div className="nt">2 consignments need attention</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* 04 · E-Invoice */}
            <section className="fb dk" id="f-einvoice" aria-labelledby="h-einvoice">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>04 · E-INVOICE</span>
                    <h2 id="h-einvoice">Generate with confidence.</h2>
                  </div>
                  <p>Check the data before submission and keep every IRN, QR code and status attached.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh">
                          <b>E-invoice · INV-1042</b>
                          <span className="chip">IRN generated</span>
                        </div>
                        <div className="qrw">
                          <svg viewBox="0 0 21 21" width="64" height="64" style={{ flex: "none", background: "#fff", border: "1px solid #e6e6ec", borderRadius: 8, padding: 5 }}>
                            <g fill="#101114">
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
                            <small>IRN</small><br />
                            <b className="mono">9f3a6c1e…b7d204c1</b><br />
                            <small>Ack no. 112410087431</small><br />
                            <span className="chip b" style={{ marginTop: 4, display: "inline-block" }}>QR code · Print ready</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>IRN and QR, together</h3>
                      <p>Generate the IRN and print-ready QR code from the invoice.</p>
                      <div className="fc-badges">
                        <span>64-Character IRN</span>
                        <span>Signed QR Generation</span>
                        <span>Government IRP Gateway</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="r"><span>Buyer GSTIN</span><span className="chip">Valid</span></div>
                        <div className="r"><span>HSN / SAC codes</span><span className="chip">Present</span></div>
                        <div className="r"><span>Place of supply</span><span className="chip">Matched</span></div>
                        <div className="r"><span>Tax split</span><span className="chip b">IGST</span></div>
                        <div className="r t"><span>Status</span><b>Ready to generate</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Validate before you send</h3>
                      <p>Check GSTIN, HSN/SAC, place of supply and tax split before submission.</p>
                      <div className="fc-badges">
                        <span>Live GSTIN Verification</span>
                        <span>Mandatory Field Guard</span>
                        <span>Error Auto-Highlight</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>Status and corrections</h3>
                      <p>Track issued, queued and cancelled e-invoices in one list.</p>
                      <div className="fc-badges">
                        <span>Batch Generation</span>
                        <span>Cancellation within 24h</span>
                        <span>E-way Bill Sync</span>
                      </div>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="r"><span>INV-1042 · Sharma Traders</span><span className="chip">IRN issued</span></div>
                        <div className="r"><span>INV-1043 · Patel Hardware</span><span className="chip b">Queued</span></div>
                        <div className="r"><span>INV-1039 · Iyer Textiles</span><span className="chip r">Cancelled</span></div>
                        <div className="nt">Last updated · Just now</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* 05 · Purchases & Payments */}
            <section className="fb lt" id="f-purchases" aria-labelledby="h-purchases">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>05 · PURCHASES & PAYMENTS</span>
                    <h2 id="h-purchases">Keep buying connected.</h2>
                  </div>
                  <p>Move from supplier request to vendor bill while purchases, stock and dues stay linked.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh"><b>RFQ-218 · Cotton yarn</b></div>
                        <div className="r"><span>Supplier A</span><b>₹420/kg</b></div>
                        <div className="r hi">
                          <span>Supplier B</span>
                          <b>₹405/kg <span className="chip" style={{ marginLeft: 6 }}>Best match</span></b>
                        </div>
                        <div className="r"><span>Supplier C</span><b>₹418/kg</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Ask, compare and choose</h3>
                      <p>Collect supplier quotes and select the right price before ordering.</p>
                      <div className="fc-badges">
                        <span>Multi-Vendor RFQs</span>
                        <span>Side-by-Side Comparison</span>
                        <span>1-Click PO Creation</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="stp">
                          <span>RFQ</span><em>→</em>
                          <span>Purchase order</span><em>→</em>
                          <span>Goods received</span><em>→</em>
                          <span className="on">Vendor bill</span>
                        </div>
                        <div className="r"><span>PO-218</span><span className="chip b">Sent</span></div>
                        <div className="r"><span>PO-219</span><span className="chip">Received</span></div>
                        <div className="r"><span>PO-220</span><span className="chip r">Overdue</span></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Bills update the business</h3>
                      <p>Connect purchase orders, vendor bills, stock and input credit.</p>
                      <div className="fc-badges">
                        <span>3-Way PO Matching</span>
                        <span>Auto Stock Inward</span>
                        <span>Direct ITC Capture</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>Know what you owe</h3>
                      <p>Track supplier balances, due dates and payment priorities.</p>
                      <div className="fc-badges">
                        <span>Supplier Aging Schedule</span>
                        <span>Due Date Reminders</span>
                        <span>Partial Payment Records</span>
                      </div>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="two">
                          <div>
                            <div className="r"><span>Iyer Textiles</span><b>₹18,200 due</b></div>
                            <div className="r"><span>Singh Agro</span><b>₹6,400 due</b></div>
                            <div className="r"><span>Patel Hardware</span><b>₹0</b></div>
                          </div>
                          <div className="side">
                            <small>Due this week</small>
                            <span className="bg">₹24,600</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* 06 · Inventory */}
            <section className="fb dk" id="f-inventory" aria-labelledby="h-inventory">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>06 · INVENTORY</span>
                    <h2 id="h-inventory">Know what is on the shelf.</h2>
                  </div>
                  <p>Add products once, let purchases and sales update stock, and keep your inventory value visible.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh"><b>Cotton shirts</b><b>148</b></div>
                        <div className="r"><span>Received from purchase</span><b>+20</b></div>
                        <div className="r"><span>Sold through invoices</span><b>−12</b></div>
                        <div className="r t"><span>Current balance</span><b>156</b></div>
                        <div className="nt">Last movement · Today, 11:42 AM</div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Add products once. Track every movement.</h3>
                      <p>Stock goes up on purchases and down on sales, with products, units and tax rates stored together.</p>
                      <div className="fc-badges">
                        <span>Real-Time Stock Adjustment</span>
                        <span>Multi-Unit Support</span>
                        <span>Item Movement History</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh"><b>Stock value</b></div>
                        <span className="bg">₹9,24,500</span>
                        <div className="r"><span>Available stock</span><b>₹8,86,200</b></div>
                        <div className="r"><span>Customer returns</span><b>₹24,800</b></div>
                        <div className="r"><span>Supplier returns</span><b>₹13,500</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Handle returns and see stock value</h3>
                      <p>Record sales or purchase returns and understand the value of the stock you hold.</p>
                      <div className="fc-badges">
                        <span>Valuation (FIFO / Average)</span>
                        <span>Debit / Credit Note Sync</span>
                        <span>Damaged Stock Tracking</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>Reorder before the shelf is empty</h3>
                      <p>Set low-stock thresholds, receive alerts and raise purchase orders when needed.</p>
                      <div className="fc-badges">
                        <span>Low-Stock Thresholds</span>
                        <span>Automated Reorder Prompts</span>
                        <span>Fast / Slow Moving Analysis</span>
                      </div>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="two">
                          <div>
                            <div className="r"><span>Canvas shoes · Threshold 20</span><span className="chip r">12 left</span></div>
                            <div className="r"><span>Leather belts · Threshold 15</span><span className="chip r">7 left</span></div>
                            <div className="r"><span>Cotton socks</span><span className="chip">Reordered</span></div>
                          </div>
                          <div className="side">
                            <span className="ab">Raise purchase order</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* 07 · Accounting & Reports */}
            <section className="fb lt" id="f-accounting" aria-labelledby="h-accounting">
              <div className="fin">
                <header className="fhd">
                  <div>
                    <span className="pill"><i></i>07 · ACCOUNTING & REPORTS</span>
                    <h2 id="h-accounting">Turn transactions into decisions.</h2>
                  </div>
                  <p>See profit, cash and balances in plain language, ready to share with your CA.</p>
                </header>
                <div className="fgrid">
                  <article className="fc c1">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh"><b>Profit & Loss</b></div>
                        <div className="r"><span>Sales</span><b>₹4,82,000</b></div>
                        <div className="r"><span>Purchases</span><b>₹2,91,500</b></div>
                        <div className="r"><span>Expenses</span><b>₹48,300</b></div>
                        <div className="r t"><span>Net profit</span><b>₹1,42,200</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Profit and loss, plainly</h3>
                      <p>See sales, purchases, expenses and net profit for any period.</p>
                      <div className="fc-badges">
                        <span>Real-Time P&L</span>
                        <span>Revenue vs Expense Split</span>
                        <span>Monthly Trends</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c2">
                    <div className="sn">
                      <div className="ui">
                        <div className="uh"><b>Cash book</b></div>
                        <div className="r"><span>Opening balance</span><b>₹82,000</b></div>
                        <div className="r"><span>Receipts today</span><b>₹1,12,400</b></div>
                        <div className="r"><span>Payments today</span><b>₹64,300</b></div>
                        <div className="r t"><span>Closing balance</span><b>₹1,30,100</b></div>
                      </div>
                    </div>
                    <div className="ft2">
                      <h3>Cash that stays in step</h3>
                      <p>Follow receipts, payments and running balances day by day.</p>
                      <div className="fc-badges">
                        <span>Daily Cash & Bank Book</span>
                        <span>Bank Reconciliation</span>
                        <span>Inflow / Outflow Summary</span>
                      </div>
                    </div>
                  </article>

                  <article className="fc c3">
                    <div className="ft2">
                      <h3>Books your CA can use</h3>
                      <p>Keep balance sheet, ledger history, exports and accountant access organised.</p>
                      <div className="fc-badges">
                        <span>Balance Sheet & Trial Balance</span>
                        <span>Dedicated CA Portal Login</span>
                        <span>1-Click Excel / Tally Export</span>
                      </div>
                    </div>
                    <div className="sn">
                      <div className="ui">
                        <div className="two">
                          <div>
                            <div className="r"><span>Balance sheet</span><b>Updated today</b></div>
                            <div className="r"><span>Transaction history</span><b>1,248 entries</b></div>
                          </div>
                          <div>
                            <div className="r"><span>Statements</span><b>Export ready</b></div>
                            <div className="r"><span>CA access</span><span className="chip">Enabled</span></div>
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

      <TerracottaCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
