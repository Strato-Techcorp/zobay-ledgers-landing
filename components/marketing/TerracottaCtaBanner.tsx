"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";
import { PressureGrid } from "@/components/prestigeui/background-grid";

interface TerracottaCtaBannerProps {
  heading?: string;
  subHeading?: string;
  description?: string;
  onNavigate?: (page: string, sec?: string) => void;
}

export default function TerracottaCtaBanner({
  heading = "Start billing smarter today.",
  description = "Create GST invoices, e-way bills and e-invoices, track stock and see your profit. One app, built for Indian businesses.",
  onNavigate,
}: TerracottaCtaBannerProps) {
  return (
    <PressureGrid
      className="bg-white cursor-crosshair select-none touch-pan-y pb-12 sm:pb-16"
      cellSize={24}
      accent="Cobalt"
      depth={1.0}
      interactive={true}
      ripples={true}
      idle={true}
      fadeEdges="both"
      strokeColor="rgba(0, 0, 0, 0.06)"
    >
      <section className="sec w cta-wall-section" aria-label="Get started with Zobay Ledger">
        <div className="cta-wall-banner">
          <div className="cta">
            <div className="copy">
              <h1>{heading}</h1>
              <p>{description}</p>
              <a className="go pointer-events-auto" href={appRoute("/register")}>
                Get Started <i>→</i>
              </a>
            </div>

            <div className="wall pointer-events-auto" aria-hidden="true">
              {/* column 1 (moves up) */}
              <div className="col">
                <Col1Cards />
                <Col1Cards />
              </div>

              {/* column 2 (moves down) */}
              <div className="col dn">
                <Col2Cards />
                <Col2Cards />
              </div>

              {/* column 3 (moves up) */}
              <div className="col">
                <Col3Cards />
                <Col3Cards />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PressureGrid>
  );
}

function Col1Cards() {
  return (
    <>
      <div className="card">
        <h4>Choose your plan</h4>
        <div className="plans">
          <div>
            <b>₹0</b>Starter
          </div>
          <div className="on">
            <b>₹499</b>Business
          </div>
          <div>
            <b>₹1,499</b>Enterprise
          </div>
        </div>
        <div className="row" style={{ marginTop: "8px" }}>
          <span>GST invoices</span>
          <span className="chip">Included</span>
        </div>
        <div className="row">
          <span>E-way bills</span>
          <span className="chip">Included</span>
        </div>
        <div className="row">
          <span>E-invoice</span>
          <span className="chip">Included</span>
        </div>
      </div>

      <div className="card login">
        <div className="g">No password. Just OTP.</div>
        <div className="f">
          <h4>Log in</h4>
          Mobile number
          <div className="in">+91 98765 43210</div>
          <div className="bt">Send OTP</div>
        </div>
      </div>

      <div className="card">
        <h4>Stock levels</h4>
        <div className="row">
          <span>Cotton shirts</span>
          <b>148</b>
        </div>
        <div className="row">
          <span>Denim jeans</span>
          <b>62</b>
        </div>
        <div className="row">
          <span>Canvas shoes</span>
          <span className="chip r">Low · 12</span>
        </div>
      </div>
    </>
  );
}

function Col2Cards() {
  return (
    <>
      <div className="card chat">
        <p className="am">Hi Sharma Traders, invoice INV-1042 for ₹24,080 is ready.</p>
        <p className="me">Got it, paying now 👍</p>
        <p className="me">Done ✓ Receipt please</p>
      </div>

      <div className="card">
        <div className="row" style={{ paddingTop: 0 }}>
          <b>Invoice #INV-1042</b>
          <span className="chip">Paid</span>
        </div>
        <div className="row">
          <span>Cotton shirts × 20</span>
          <b>₹12,000</b>
        </div>
        <div className="row">
          <span>Denim × 10</span>
          <b>₹9,500</b>
        </div>
        <div className="row">
          <span>GST 12%</span>
          <b>₹2,580</b>
        </div>
        <div className="row">
          <b>Total</b>
          <b>₹24,080</b>
        </div>
      </div>

      <div className="card">
        <h4>GST summary</h4>
        <span className="big">₹16,800</span>
        <div className="prog">
          <i />
        </div>
        <div className="row" style={{ marginTop: "8px" }}>
          <span>Output tax</span>
          <b>₹48,200</b>
        </div>
        <div className="row">
          <span>Input credit</span>
          <b>₹31,400</b>
        </div>
      </div>
    </>
  );
}

function Col3Cards() {
  return (
    <>
      <div className="card globe">
        <h4>All across India</h4>
        Bill customers in every state, with the right GST each time.
        <div className="s" />
      </div>

      <div className="card">
        <div className="row" style={{ paddingTop: 0 }}>
          <b>E-way bill</b>
          <span className="chip b">Generated</span>
        </div>
        <div className="row">
          <span>Consignment value</span>
          <b>₹84,500</b>
        </div>
        <div className="row">
          <span>Vehicle</span>
          <b>MH 12 AB 1234</b>
        </div>
        <div className="row">
          <span>Valid till</span>
          <b>25 Nov</b>
        </div>
      </div>

      <div className="card">
        <h4>Profit this month</h4>
        <span className="big">₹1,82,400</span>
        <div className="bars">
          <i style={{ height: "35%" }} />
          <i style={{ height: "50%" }} />
          <i style={{ height: "42%" }} />
          <i className="on" style={{ height: "90%" }} />
          <i style={{ height: "58%" }} />
          <i style={{ height: "70%" }} />
        </div>
      </div>
    </>
  );
}
