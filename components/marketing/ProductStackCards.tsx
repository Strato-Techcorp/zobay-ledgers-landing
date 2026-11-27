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
    {
      label: "Share & Collect",
      tag: "Payments",
      title: "Share and get paid faster",
      description: "See what is paid, pending and overdue without opening a register.",
      meta: [
        { label: "Delivery", value: "WhatsApp, email or link" },
        { label: "Collections", value: "Part payments & overdue list" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <div className="row" style={{ border: 0, paddingTop: 0 }}>
              <b>Invoice #INV-1042</b>
              <span className="chip">Paid</span>
            </div>
            <div className="row"><span>Cotton shirts × 20</span><b>₹12,000</b></div>
            <div className="row"><span>Denim × 10</span><b>₹9,500</b></div>
            <div className="row"><span>GST 12%</span><b>₹2,580</b></div>
            <div className="row"><b>Total</b><b>₹24,080</b></div>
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
    {
      label: "Credit & Returns",
      tag: "Compliance",
      title: "Input credit and returns, tracked",
      description: "Know which credit you can claim and which return is next in line.",
      meta: [
        { label: "Purchase ITC", value: "Captured automatically" },
        { label: "Accountant", value: "Figures ready for your CA" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>GST returns</b>
            <div className="row"><span>GSTR-1 · October</span><span className="chip">Ready</span></div>
            <div className="row"><span>GSTR-3B · October</span><span className="chip b">In review</span></div>
            <div className="row"><span>GSTR-1 · November</span><span className="chip w">Due in 6 days</span></div>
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
            <div className="row"><span>Valid till</span><b>25 Nov</b></div>
          </div>
        </MockupStage>
      ),
    },
    {
      label: "Consignment Tracking",
      tag: "Validity",
      title: "Keep track of every consignment",
      description: "See which bills are active, which are about to expire and which need an extension.",
      meta: [
        { label: "Alerts", value: "Reminders before expiry" },
        { label: "Records", value: "History linked to customer" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>E-way bills</b>
            <div className="row"><span>EWB · INV-1042</span><span className="chip">Active</span></div>
            <div className="row"><span>EWB · INV-1040</span><span className="chip b">Extended</span></div>
            <div className="row"><span>EWB · INV-1037</span><span className="chip r">Expires today</span></div>
          </div>
        </MockupStage>
      ),
    },
    {
      label: "Transport Updates",
      tag: "Logistics",
      title: "Transport details, always up to date",
      description: "Vehicle changed on the way? Update it once and keep the record straight.",
      meta: [
        { label: "Edits", value: "Vehicle & transporter" },
        { label: "Compliance", value: "Distance & validity shown" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Transport details</b>
            <div className="row"><span>Transporter</span><b>Shree Logistics</b></div>
            <div className="row"><span>Vehicle</span><b>MH 12 AB 1234</b></div>
            <div className="row"><span>Distance</span><b>148 km</b></div>
            <div className="row"><span>Valid for</span><b>1 day</b></div>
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
              <svg viewBox="0 0 21 21" width="64" height="64" style={{ flex: "none", background: "#fff", border: "1px solid #e6e6ec", borderRadius: "8px", padding: "5px" }}>
                <g fill="#101114">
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
    {
      label: "Pre-Check Validation",
      tag: "Error Prevention",
      title: "Validation before you generate",
      description: "Most rejections come from small data gaps. We flag them while you are still on the invoice.",
      meta: [
        { label: "Verified", value: "GSTIN, HSN & place of supply" },
        { label: "Tax Split", value: "Checked against buyer state" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Checked before you generate</b>
            <div className="row"><span>Buyer GSTIN</span><span className="chip">Valid</span></div>
            <div className="row"><span>HSN / SAC codes</span><span className="chip">Present</span></div>
            <div className="row"><span>Place of supply</span><span className="chip">Matched</span></div>
            <div className="row"><span>Tax split</span><span className="chip b">IGST</span></div>
          </div>
        </MockupStage>
      ),
    },
    {
      label: "Status & Cancellations",
      tag: "Audit",
      title: "Track status and cancellations",
      description: "See every e-invoice and what happened to it, in one list.",
      meta: [
        { label: "Visibility", value: "Issued, queued & cancelled" },
        { label: "Window", value: "Cancel within allowed time" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>E-invoice status</b>
            <div className="row"><span>INV-1042 · Sharma Traders</span><span className="chip">IRN issued</span></div>
            <div className="row"><span>INV-1043 · Patel Hardware</span><span className="chip b">Queued</span></div>
            <div className="row"><span>INV-1039 · Iyer Textiles</span><span className="chip r">Cancelled</span></div>
          </div>
        </MockupStage>
      ),
    },
  ],
  purchases: [
    {
      label: "Request to Receipt",
      tag: "Procurement",
      title: "From request to receipt",
      description: "Keep every step of buying connected, so nothing falls between papers.",
      meta: [
        { label: "Linked", value: "RFQ, order & vendor bill" },
        { label: "Automation", value: "Stock & ITC updated" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Purchase orders</b>
            <div className="row"><span>PO-218 · Patel Hardware</span><span className="chip b">Sent</span></div>
            <div className="row"><span>PO-219 · Iyer Textiles</span><span className="chip">Received</span></div>
            <div className="row"><span>PO-220 · Singh Agro</span><span className="chip r">Overdue</span></div>
          </div>
        </MockupStage>
      ),
    },
    {
      label: "Supplier Balances",
      tag: "Payables",
      title: "Know what you owe",
      description: "Supplier balances update with every bill so you can plan payments.",
      meta: [
        { label: "Tracking", value: "Dues by supplier & date" },
        { label: "History", value: "Full bills per party" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Supplier balances</b>
            <div className="row"><span>Iyer Textiles</span><b>₹18,200 due</b></div>
            <div className="row"><span>Singh Agro</span><b>₹6,400 due</b></div>
            <div className="row"><span>Patel Hardware</span><b>₹0</b></div>
            <div className="row"><span>Payments</span><span className="chip w">Coming soon</span></div>
          </div>
        </MockupStage>
      ),
    },
  ],
  inventory: [
    {
      label: "Auto Stock Sync",
      tag: "Real-Time",
      title: "Stock that updates itself",
      description: "Sell an item and the count drops. Receive a purchase and it rises.",
      meta: [
        { label: "Live Count", value: "Zero manual adjusting" },
        { label: "Valuation", value: "Stock value in reports" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Stock levels</b>
            <div className="row"><span>Cotton shirts</span><b>148</b></div>
            <div className="row"><span>Denim jeans</span><b>62</b></div>
            <div className="row"><span>Canvas shoes</span><span className="chip r">Low · 12</span></div>
          </div>
        </MockupStage>
      ),
    },
    {
      label: "Low-Stock Alerts",
      tag: "Reordering",
      title: "Never run out of best sellers",
      description: "Set a minimum level and get alerted before the shelf is empty.",
      meta: [
        { label: "Alerts", value: "Low-stock list in one place" },
        { label: "Action", value: "Raise PO from the alert" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Low-stock alerts</b>
            <div className="row"><span>Canvas shoes</span><span className="chip r">12 left</span></div>
            <div className="row"><span>Leather belts</span><span className="chip r">7 left</span></div>
            <div className="row"><span>Cotton socks</span><span className="chip">Reordered</span></div>
          </div>
        </MockupStage>
      ),
    },
    {
      label: "Bulk Import",
      tag: "Onboarding",
      title: "Add hundreds of products in minutes",
      description: "Upload your existing list and match the columns once.",
      meta: [
        { label: "Format", value: "Works with spreadsheets" },
        { label: "Details", value: "Tax rates & units included" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Import products</b>
            <div className="row" style={{ border: "1px solid #e6e6ec", borderRadius: "10px", padding: "9px 12px", margin: "10px 0" }}>
              <span>products.xlsx</span>
              <span className="chip">24 rows</span>
            </div>
            <div className="prog"><i style={{ width: "82%" }} /></div>
            <span>Matching columns…</span>
          </div>
        </MockupStage>
      ),
    },
  ],
  accounting: [
    {
      label: "Plain-Language Reports",
      tag: "P&L & Balance Sheet",
      title: "Reports without the jargon",
      description: "Profit and tax numbers in plain language, updated as your team works.",
      meta: [
        { label: "Statements", value: "P&L and Balance Sheet" },
        { label: "Export", value: "Ready when your CA asks" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Profit &amp; Loss</b>
            <div className="row"><span>Sales</span><b>₹4,82,000</b></div>
            <div className="row"><span>Purchases</span><b>₹2,91,500</b></div>
            <div className="row"><span>Expenses</span><b>₹48,300</b></div>
            <div className="row"><span>Net profit</span><b>₹1,42,200</b></div>
          </div>
        </MockupStage>
      ),
    },
    {
      label: "Cash & Bank Book",
      tag: "Daily Ledger",
      title: "Cash and bank, always in step",
      description: "Follow every rupee in and out with a clear running balance.",
      meta: [
        { label: "Books", value: "Cash & bank by day" },
        { label: "Balances", value: "Closing carried forward" },
      ],
      media: (
        <MockupStage>
          <div className="mc">
            <b>Cash book</b>
            <div className="row"><span>Opening balance</span><b>₹82,000</b></div>
            <div className="row"><span>Receipts today</span><b>₹1,12,400</b></div>
            <div className="row"><span>Payments today</span><b>₹64,300</b></div>
            <div className="row"><span>Closing balance</span><b>₹1,30,100</b></div>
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
