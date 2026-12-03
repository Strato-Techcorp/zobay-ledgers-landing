"use client";

import React from "react";
import { StackingCards, type StackingCardItem } from "@/components/prestigeui/stacking-cards";

function MockupStage({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="h-full w-full flex items-center justify-center p-5 sm:p-8"
      style={{ background: "linear-gradient(155deg, #BCD9FF 0%, #EAF3FF 100%)" }}
    >
      {children}
    </div>
  );
}

const PRODUCT_STACKS: Record<string, StackingCardItem[]> = {
  invoicing: [
    {
      label: "Quotation to Invoice",
      tag: "Sales Flow",
      title: "Quotation to invoice in one click",
      description: "Send a price quote, then turn it into a tax invoice once it is accepted.",
      meta: [
        { label: "Tracking", value: "Validity dates & status" },
        { label: "Accuracy", value: "All items carry over" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <div className="row" style={{ border: 0, paddingTop: 0 }}>
              <b>Quotation #QT-218</b>
              <span className="chip b">Awaiting reply</span>
            </div>
            <div className="row"><span>Patel Hardware</span><b>14 items</b></div>
            <div className="row"><span>Valid till</span><b>24 Nov</b></div>
            <div className="row"><span>Total</span><b>₹61,400</b></div>
            <div className="row"><span>Next step</span><b>Convert to invoice</b></div>
          </div>
        </MockupStage>
      ),
    },
  ],
  gst: [
    {
      label: "Tax Position",
      tag: "GST Summary",
      title: "See your tax position at a glance",
      description: "Every invoice and bill feeds one clear GST summary.",
      meta: [
        { label: "Calculation", value: "Output vs input credit" },
        { label: "Visibility", value: "Net payable by period" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            GST summary
            <span className="big">₹16,800</span>
            <div className="prog"><i /></div>
            <div className="row"><span>Output tax</span><b>₹48,200</b></div>
            <div className="row"><span>Input credit</span><b>₹31,400</b></div>
          </div>
        </MockupStage>
      ),
    },
  ],
  eway: [
    {
      label: "Invoice to E-way Bill",
      tag: "One Form",
      title: "From invoice to e-way bill",
      description: "Choose the invoice, add the transport details and your e-way bill is ready to share with the driver.",
      meta: [
        { label: "Auto-fill", value: "Items & consignment value" },
        { label: "Sharing", value: "WhatsApp or print" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <div className="row" style={{ border: 0, paddingTop: 0 }}>
              <b>E-way bill</b>
              <span className="chip">Generated</span>
            </div>
            <div className="row"><span>Consignment value</span><b>₹84,500</b></div>
            <div className="row"><span>Vehicle</span><b>MH 12 AB 1234</b></div>
            <div className="row"><span>Valid till</span><b>30 days</b></div>
          </div>
        </MockupStage>
      ),
    },
  ],
  einvoice: [
    {
      label: "IRN & QR Code",
      tag: "E-Invoice",
      title: "Generate an e-invoice with confidence",
      description: "Pick an invoice, run the checks and generate the IRN and QR code. They are stored on the invoice itself.",
      meta: [
        { label: "Stored", value: "IRN, ack no. & date" },
        { label: "Template", value: "Print-ready QR code" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <div className="row" style={{ border: 0, paddingTop: 0 }}>
              <b>E-invoice INV-1042</b>
              <span className="chip">IRN generated</span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", marginTop: "8px" }}>
              <svg viewBox="0 0 21 21" width="64" height="64" style={{ flex: "none", background: "#fff", border: "1px solid #D5DEEC", borderRadius: "8px", padding: "5px" }}>
                <g fill="#0A2645">
                  <rect x="0" y="7" width="1" height="1" /><rect x="0" y="10" width="1" height="1" />
                  <rect x="1" y="7" width="1" height="1" /><rect x="3" y="9" width="1" height="1" />
                  <rect x="5" y="7" width="1" height="1" /><rect x="8" y="4" width="1" height="1" />
                  <rect x="8" y="9" width="1" height="1" /><rect x="9" y="1" width="1" height="1" />
                  <rect x="10" y="5" width="1" height="1" /><rect x="13" y="9" width="1" height="1" />
                  <rect x="15" y="10" width="1" height="1" /><rect x="18" y="9" width="1" height="1" />
                  <path d="M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2z" fillRule="evenodd" />
                </g>
              </svg>
              <div style={{ minWidth: 0 }}>
                <span>IRN</span><br />
                <b style={{ fontSize: "10px", wordBreak: "break-all" }}>9f3a6c1e…b7d204c1</b><br />
                <span>Ack no. 112410087431</span>
              </div>
            </div>
          </div>
        </MockupStage>
      ),
    },
  ],
  purchases: [
    {
      label: "Request to Receipt",
      tag: "Purchases",
      title: "From request to receipt",
      description: "Ask suppliers for quotes, place the purchase order and match the bill once goods arrive.",
      meta: [
        { label: "Linked", value: "Quote, order & vendor bill" },
        { label: "Automation", value: "Stock updates when bill recorded" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <div className="row" style={{ border: 0, paddingTop: 0 }}>
              <b>PO-218 · Patel Hardware</b>
              <span className="chip">Goods received</span>
            </div>
            <div className="row"><span>Steel rods × 50</span><b>₹32,500</b></div>
            <div className="row"><span>Cement × 20 bags</span><b>₹8,400</b></div>
            <div className="row"><span>Bill status</span><b>Matched with PO</b></div>
          </div>
        </MockupStage>
      ),
    },
  ],
  inventory: [
    {
      label: "Auto Stock Sync",
      tag: "Live Inventory",
      title: "Stock that updates itself",
      description: "Every invoice lowers your stock; every purchase bill adds to it.",
      meta: [
        { label: "Live Count", value: "Available, committed & incoming" },
        { label: "Valuation", value: "Current stock value" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <div className="row" style={{ border: 0, paddingTop: 0 }}>
              <b>Stock overview</b>
              <span className="chip">Live</span>
            </div>
            <div className="row"><span>Total items</span><b>1,240 units</b></div>
            <div className="row"><span>Stock value</span><b>₹8,42,000</b></div>
            <div className="row"><span>Low-stock items</span><b style={{ color: "#ef4444" }}>3 items</b></div>
          </div>
        </MockupStage>
      ),
    },
  ],
  accounting: [
    {
      label: "Plain-Language Reports",
      tag: "Books & Reports",
      title: "Reports without the jargon",
      description: "Profit and tax numbers in plain language, updated as your team works.",
      meta: [
        { label: "Statements", value: "P&L and Balance Sheet" },
        { label: "Export", value: "Ready for your CA" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Profit & Loss</b>
            <div className="row"><span>Sales</span><b>₹4,82,000</b></div>
            <div className="row"><span>Purchases</span><b>₹2,91,500</b></div>
            <div className="row"><span>Expenses</span><b>₹48,300</b></div>
            <div className="row"><span>Net profit</span><b>₹1,42,200</b></div>
          </div>
        </MockupStage>
      ),
    },
  ],
};

export default function ProductStackSection({ section }: { section: keyof typeof PRODUCT_STACKS }) {
  const items = PRODUCT_STACKS[section];
  if (!items) return null;
  return <StackingCards items={items} top={96} smooth={false} className="mt-4" />;
}
