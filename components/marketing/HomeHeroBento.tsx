"use client";

import React, { useEffect, useRef, useState } from "react";
import { appRoute } from "@/lib/appUrl";
import HeroBarsBackground from "./HeroBarsBackground";

const HERO_TABS = [
  {
    label: "Invoicing",
    msg: "Create a GST invoice for Sharma Traders, ₹84,500.",
    caption: "Step 3 of 3 · E-way bill · Execute",
    steps: [
      {
        idx: "01 / 03",
        title: "Invoice",
        desc: "Created INV-2041 for Sharma Traders.",
        hasDetail: false,
      },
      {
        idx: "02 / 03",
        title: "GST",
        desc: "Split 18% into CGST and SGST.",
        hasDetail: false,
      },
      {
        idx: "03 / 03",
        title: "E-way bill",
        desc: "Generates the bill for the transport.",
        hasDetail: true,
      },
    ],
    detail: {
      checkTitle: "Check the invoice",
      checkDesc: "Value (₹84,500) is above ₹50,000, so an e-way bill is required.",
      actionTitle: "Generate the bill",
      code: "ewaybill.generate\ninvoice: INV-2041 · vehicle: KA-01-AB-1234",
      execStatus: "Sending to the GST portal",
      doneStatus: "E-way bill #EWB-449018273412 generated",
    },
  },
  {
    label: "Inventory",
    msg: "Which items are running low in the godown?",
    caption: "Step 3 of 3 · Reorder alert · Execute",
    steps: [
      {
        idx: "01 / 03",
        title: "Stock scan",
        desc: "Checked 248 SKUs across Godown A & B.",
        hasDetail: false,
      },
      {
        idx: "02 / 03",
        title: "Low-stock alert",
        desc: "Found 4 items below reorder level.",
        hasDetail: false,
      },
      {
        idx: "03 / 03",
        title: "Purchase order",
        desc: "Drafts PO-312 for Metro Distributors.",
        hasDetail: true,
      },
    ],
    detail: {
      checkTitle: "Threshold check",
      checkDesc: "Cotton Shirts (8 pcs) & Denim Jeans (5 pcs) are below minimum stock.",
      actionTitle: "Prepare purchase order",
      code: "po.create\nsupplier: Metro Distributors · items: 4 SKUs",
      execStatus: "Ready to send to supplier",
      doneStatus: "PO-312 sent to Metro Distributors",
    },
  },
  {
    label: "Ledgers",
    msg: "Show Kapoor & Sons’ outstanding balance.",
    caption: "Step 3 of 3 · Payment reminder · Execute",
    steps: [
      {
        idx: "01 / 03",
        title: "Party lookup",
        desc: "Matched Kapoor & Sons (14-day terms).",
        hasDetail: false,
      },
      {
        idx: "02 / 03",
        title: "Balance due",
        desc: "₹42,800 pending across 2 invoices.",
        hasDetail: false,
      },
      {
        idx: "03 / 03",
        title: "Reminder",
        desc: "Sends a polite UPI payment link.",
        hasDetail: true,
      },
    ],
    detail: {
      checkTitle: "Verify overdue bills",
      checkDesc: "INV-1039 (₹24,550) & INV-1044 (₹18,250) due this week.",
      actionTitle: "Send payment link",
      code: "ledger.remind\nparty: Kapoor & Sons · amount: ₹42,800",
      execStatus: "Sending WhatsApp & SMS link",
      doneStatus: "Payment reminder sent to Kapoor & Sons",
    },
  },
  {
    label: "GST",
    msg: "What is my GST payable this month?",
    caption: "Step 3 of 3 · GSTR-3B summary · Execute",
    steps: [
      {
        idx: "01 / 03",
        title: "Output tax",
        desc: "Computed ₹48,200 across 142 sales.",
        hasDetail: false,
      },
      {
        idx: "02 / 03",
        title: "Input credit",
        desc: "Matched ₹31,400 eligible ITC from bills.",
        hasDetail: false,
      },
      {
        idx: "03 / 03",
        title: "Net GST payable",
        desc: "Prepares ₹16,800 GSTR-3B return.",
        hasDetail: true,
      },
    ],
    detail: {
      checkTitle: "Reconcile ITC",
      checkDesc: "Output ₹48,200 − Input ₹31,400 = ₹16,800 net payable.",
      actionTitle: "Export GSTR-3B JSON",
      code: "gst.export\nperiod: current · payable: ₹16,800",
      execStatus: "Preparing GSTR-3B summary",
      doneStatus: "GSTR-3B summary exported",
    },
  },
] as const;

const BENTO_STYLES = `
  .zhb {
    --zhb-bg: #ffffff;
    --zhb-card: #E6F0F4;
    --zhb-mid: #D5DEEC;
    --zhb-dark: #0F2B5E;
    --zhb-border: #D5DEEC;
    --zhb-text: #0A1A33;
    --zhb-muted: #5B6B85;
    --zhb-black: #0F2B5E;
    --zhb-accent: #1A8A9E;
    --zhb-onblack: #ffffff;
    --zhb-panel: rgba(255, 255, 255, 0.85);
    color: var(--zhb-text);
    font-family: var(--font-inter), Inter, system-ui, sans-serif;
    padding: 84px 0 56px;
    overflow-y: visible;
  }

  .zhb-top {
    display: flex;
    justify-content: space-between;
    gap: 40px;
    align-items: flex-start;
    flex-wrap: wrap;
    margin-bottom: 64px;
  }

  .zhb-top h1,
  .zhb-top h2 {
    font-weight: 500;
    font-size: clamp(1.85rem, 3.1vw, 2.85rem);
    letter-spacing: -0.03em;
    line-height: 1.12;
    max-width: 760px;
    color: #374151;
    margin: 0;
  }

  .zhb-top h1 b,
  .zhb-top h2 b {
    font-weight: 600;
    color: var(--zhb-text);
  }

  .zhb-top-right {
    max-width: 420px;
    padding-top: 4px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .zhb-top p {
    font-size: 14px;
    line-height: 1.5;
    color: var(--zhb-muted);
    margin: 0;
  }

  .zhb-top-cta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  .landing-root .zhb-top-cta a.zhb-cta-dk {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    background: linear-gradient(180deg, #1A8A9E 0%, #0F2B5E 100%);
    color: #ffffff;
    border-radius: 8px;
    padding: 10px 20px;
    font: 500 13px var(--font-inter), Inter, sans-serif;
    text-decoration: none;
    box-shadow: 0 8px 20px rgba(49, 85, 217, 0.22);
    transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  }

  .landing-root .zhb-top-cta a.zhb-cta-dk:hover {
    background: linear-gradient(180deg, #147283 0%, #0A1A33 100%);
    box-shadow: 0 10px 24px rgba(49, 85, 217, 0.30);
    transform: translateY(-1px);
  }

  .landing-root .zhb-top-cta a.zhb-cta-lt {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    background: #ffffff;
    color: #0F2B5E;
    border: 1px solid var(--zhb-border);
    border-radius: 8px;
    padding: 10px 20px;
    font: 500 13px var(--font-inter), Inter, sans-serif;
    text-decoration: none;
    transition: background 0.2s ease, transform 0.2s ease;
  }

  .landing-root .zhb-top-cta a.zhb-cta-lt:hover {
    background: var(--zhb-card);
    transform: translateY(-1px);
  }

  .zhb-grid {
    display: grid;
    grid-template-columns: minmax(0, 4fr) minmax(0, 3.5fr) minmax(0, 4.5fr);
    gap: 14px;
    align-items: stretch;
    width: 100%;
  }

  .zhb-grid > * {
    min-width: 0;
  }

  @media (max-width: 980px) {
    .zhb-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .zhb-card {
    border-radius: 24px;
    position: relative;
    min-width: 0;
    max-width: 100%;
  }

  /* Left feature card */
  .zhb-feat {
    background: linear-gradient(135deg, #0F2B5E 0%, #1A8A9E 100%);
    border: 1px solid rgba(15, 43, 94, 0.45);
    padding: 18px;
    display: flex;
    flex-direction: column;
    color: #ffffff;
  }

  .zhb-tabs {
    display: flex;
    gap: 2px;
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 999px;
    padding: 3px;
    width: 100%;
    max-width: 100%;
    overflow-x: auto;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .zhb-tabs::-webkit-scrollbar {
    display: none;
  }

  .zhb-tabs button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 1 0 auto;
    min-width: 0;
    min-height: 36px;
    border: 0;
    background: none;
    font: 500 12px var(--font-inter), Inter, sans-serif;
    padding: 7px 10px;
    border-radius: 999px;
    color: var(--zhb-muted);
    cursor: pointer;
    white-space: nowrap;
    scroll-snap-align: start;
    transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  }

  .zhb-tabs button[aria-selected="true"] {
    background: #ffffff;
    color: var(--zhb-text);
    box-shadow: 0 1px 3px rgba(10, 38, 69, 0.08);
  }

  .zhb-tabs button:focus-visible,
  .zhb-btn:focus-visible {
    outline: 2px solid var(--zhb-dark);
    outline-offset: 2px;
  }

  .zhb-stage {
    perspective: 950px;
    width: min(300px, 100%);
    max-width: 100%;
    margin: auto;
    padding: 12px 0;
    animation: zhb-float 5s ease-in-out infinite;
    touch-action: pan-y;
  }

  @keyframes zhb-float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-6px);
    }
  }

  @keyframes zhb-ambient-3d {
    0%, 100% {
      transform: rotateX(2deg) rotateY(-4deg) translate3d(0px, 0px, 0);
    }
    50% {
      transform: rotateX(-2.5deg) rotateY(4.5deg) translate3d(0px, -2px, 6px);
    }
  }

  .zhb-live {
    position: relative;
    min-height: 168px;
    border-radius: 18px;
    transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(var(--tx, 0px), var(--ty, 0px), 0);
    transform-style: preserve-3d;
    transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
    will-change: transform;
  }

  .zhb-live[data-idle="true"] {
    animation: zhb-ambient-3d 6s ease-in-out infinite;
  }

  .zhb-live:hover {
    transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(var(--tx, 0px), var(--ty, 0px), 8px) scale(1.03);
  }

  .zhb-face {
    position: relative;
    height: 100%;
    border-radius: 18px;
    padding: 16px 18px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #ffffff;
    color: var(--zhb-text);
    border: 1px solid var(--zhb-border);
    box-shadow: 0 20px 36px -16px rgba(10, 38, 69, 0.22);
    transform-style: preserve-3d;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .zhb-live:hover .zhb-face {
    border-color: rgba(45, 212, 160, 0.35);
    box-shadow: 0 28px 48px -16px rgba(10, 38, 69, 0.28);
  }

  .zhb-glare {
    position: absolute;
    inset: 0;
    pointer-events: none;
    border-radius: inherit;
    opacity: 0;
    background: radial-gradient(
      260px circle at var(--mx, 50%) var(--my, 50%),
      rgba(45, 212, 160, 0.16),
      rgba(255, 255, 255, 0.55) 36%,
      transparent 72%
    );
    transition: opacity 0.25s ease;
  }

  .zhb-live:hover .zhb-glare,
  .zhb-sf:hover .zhb-glare {
    opacity: 1;
  }

  /* Interactive 4-corner brackets */
  .zhb-corner {
    position: absolute;
    width: 14px;
    height: 14px;
    pointer-events: none;
    border-color: #1A8A9E;
    border-style: solid;
    border-width: 0;
    opacity: 0;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  .zhb-corner.tl {
    top: 8px;
    left: 8px;
    border-top-width: 2px;
    border-left-width: 2px;
    border-top-left-radius: 6px;
    opacity: var(--c-tl, 0);
    transform: translate3d(calc((1 - var(--c-tl, 0)) * 3px), calc((1 - var(--c-tl, 0)) * 3px), 18px);
  }

  .zhb-corner.tr {
    top: 8px;
    right: 8px;
    border-top-width: 2px;
    border-right-width: 2px;
    border-top-right-radius: 6px;
    opacity: var(--c-tr, 0);
    transform: translate3d(calc((1 - var(--c-tr, 0)) * -3px), calc((1 - var(--c-tr, 0)) * 3px), 18px);
  }

  .zhb-corner.bl {
    bottom: 8px;
    left: 8px;
    border-bottom-width: 2px;
    border-left-width: 2px;
    border-bottom-left-radius: 6px;
    opacity: var(--c-bl, 0);
    transform: translate3d(calc((1 - var(--c-bl, 0)) * 3px), calc((1 - var(--c-bl, 0)) * -3px), 18px);
  }

  .zhb-corner.br {
    bottom: 8px;
    right: 8px;
    border-bottom-width: 2px;
    border-right-width: 2px;
    border-bottom-right-radius: 6px;
    opacity: var(--c-br, 0);
    transform: translate3d(calc((1 - var(--c-br, 0)) * -3px), calc((1 - var(--c-br, 0)) * -3px), 18px);
  }

  .zhb-depth-sm {
    transform: translateZ(14px);
  }

  .zhb-depth-md {
    transform: translateZ(24px);
  }

  .zhb-face small {
    font-size: 11px;
    color: var(--zhb-muted);
  }

  .zhb-hint {
    margin-top: auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .zhb-lh {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11px;
    padding-bottom: 9px;
    border-bottom: 1px solid #ececee;
  }

  .zhb-lt {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--zhb-muted);
    font-weight: 600;
    letter-spacing: 0.04em;
  }

  .zhb-lt i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #1A8A9E;
    display: inline-block;
  }

  .zhb-lh b {
    color: #1A8A9E;
    font-weight: 600;
  }

  .zhb-lr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    padding: 9px 0;
    font-size: 12.5px;
  }

  .zhb-lr + .zhb-lr {
    border-top: 1px solid #ececee;
  }

  .zhb-lr strong {
    font-weight: 600;
  }

  .zhb-lr .zhb-nm {
    color: var(--zhb-muted);
  }

  .zhb-lr em {
    font-style: normal;
    background: #dcfce7;
    color: #1A8A9E;
    border-radius: 999px;
    padding: 2px 9px;
    font-size: 11px;
    font-weight: 600;
  }

  .zhb-feat h2 {
    text-align: center;
    font-weight: 600;
    font-size: 22px;
    margin-top: 16px;
    margin-bottom: auto;
    letter-spacing: -0.02em;
    color: #ffffff;
  }

  .zhb-who {
    display: flex;
    gap: 8px;
    align-items: center;
    font-size: 11.5px;
    padding-top: 14px;
    color: rgba(255, 255, 255, 0.76);
  }

  .zhb-who strong {
    color: #ffffff;
  }

  .zhb-av {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.24);
    display: inline-block;
  }

  .zhb-bubble {
    margin-top: 8px;
    border: 1px solid rgba(255, 255, 255, 0.22);
    background: rgba(255, 255, 255, 0.95);
    border-radius: 12px;
    padding: 11px 14px;
    font-size: 13px;
    line-height: 1.45;
    min-height: 46px;
    color: var(--zhb-text);
    word-break: break-word;
  }

  .zhb-cap {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.72);
    margin-top: 10px;
  }

  /* Middle steps column */
  .zhb-steps {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .zhb-steps::before {
    content: "";
    position: absolute;
    inset: 12px -10px;
    border-radius: 28px;
    background: radial-gradient(
        circle at 20% 22%,
        rgba(15, 23, 42, 0.09) 0%,
        transparent 52%
      ),
      radial-gradient(
        circle at 82% 78%,
        rgba(71, 85, 105, 0.12) 0%,
        transparent 56%
      ),
      radial-gradient(
        circle at 50% 48%,
        rgba(148, 163, 184, 0.14) 0%,
        transparent 65%
      );
    filter: blur(20px);
    pointer-events: none;
    z-index: 0;
  }

  .zhb-step {
    position: relative;
    z-index: 1;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.44) 0%,
      rgba(255, 255, 255, 0.16) 50%,
      rgba(255, 255, 255, 0.32) 100%
    );
    backdrop-filter: blur(22px) saturate(140%);
    -webkit-backdrop-filter: blur(22px) saturate(140%);
    border-radius: 22px;
    padding: 16px;
    border: 1px solid rgba(255, 255, 255, 0.92);
    box-shadow:
      0 14px 34px rgba(15, 23, 42, 0.09),
      0 0 0 1px rgba(15, 23, 42, 0.06),
      inset 0 1.5px 1px rgba(255, 255, 255, 1),
      inset 0 -1.5px 2px rgba(15, 23, 42, 0.05),
      inset 0 0 22px rgba(255, 255, 255, 0.35);
    transition: background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  }

  .zhb-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }

  .zhb-idx {
    font-size: 10.5px;
    letter-spacing: 0.06em;
    color: var(--zhb-muted);
  }

  .zhb-step h3 {
    font-weight: 600;
    font-size: 14.5px;
    margin-top: 3px;
    color: var(--zhb-text);
  }

  .zhb-step p {
    font-size: 11.5px;
    color: var(--zhb-muted);
    margin-top: 2px;
  }

  .zhb-pill {
    display: inline-flex;
    flex-shrink: 0;
    gap: 5px;
    align-items: center;
    background: rgba(255, 255, 255, 0.38);
    backdrop-filter: blur(14px) saturate(160%);
    -webkit-backdrop-filter: blur(14px) saturate(160%);
    border: 1px solid rgba(255, 255, 255, 0.7);
    box-shadow:
      0 2px 10px rgba(15, 23, 42, 0.05),
      inset 0 1px 0 rgba(255, 255, 255, 0.85);
    border-radius: 999px;
    padding: 3px 9px;
    font-size: 11px;
    white-space: nowrap;
    color: var(--zhb-text);
  }

  .zhb-pill i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #a1a1aa;
    display: inline-block;
  }

  .zhb-pill.done i,
  .zhb-pill.run i {
    background: var(--zhb-accent);
  }

  .zhb-pill.run i {
    animation: zhb-pulse 1.2s infinite;
  }

  @keyframes zhb-pulse {
    50% {
      opacity: 0.3;
    }
  }

  .zhb-detail {
    display: block;
    margin-top: 10px;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.38) 0%,
      rgba(255, 255, 255, 0.16) 100%
    );
    backdrop-filter: blur(16px) saturate(140%);
    -webkit-backdrop-filter: blur(16px) saturate(140%);
    border: 1px solid rgba(255, 255, 255, 0.86);
    box-shadow:
      0 6px 20px rgba(15, 23, 42, 0.06),
      0 0 0 1px rgba(15, 23, 42, 0.04),
      inset 0 1px 1px rgba(255, 255, 255, 0.95),
      inset 0 0 14px rgba(255, 255, 255, 0.24);
    border-radius: 14px;
    padding: 10px 12px;
    font-size: 11.5px;
    color: var(--zhb-muted);
    opacity: 0.82;
    transition: opacity 0.25s ease, border-color 0.25s ease;
  }

  .zhb-step.open .zhb-detail {
    opacity: 1;
    border-color: rgba(255, 255, 255, 0.88);
  }

  .zhb-detail b {
    display: block;
    color: var(--zhb-text);
    font-weight: 600;
    font-size: 12px;
    margin-top: 7px;
  }

  .zhb-detail b:first-child {
    margin-top: 0;
  }

  .zhb-detail code {
    display: block;
    margin-top: 4px;
    background: var(--zhb-card);
    border-radius: 8px;
    padding: 6px 8px;
    font: 10.5px ui-monospace, Menlo, monospace;
    color: var(--zhb-text);
    white-space: pre-wrap;
  }

  .zhb-bar {
    height: 3px;
    background: var(--zhb-border);
    border-radius: 3px;
    margin-top: 8px;
    overflow: hidden;
  }

  .zhb-bar span {
    display: block;
    height: 100%;
    width: 0;
    background: var(--zhb-black);
  }

  .zhb-step.open .zhb-bar span {
    animation: zhb-fill 2.4s linear infinite;
  }

  .zhb-step.done .zhb-bar span {
    width: 100%;
    background: var(--zhb-accent);
  }

  @keyframes zhb-fill {
    to {
      width: 100%;
    }
  }

  /* Right column */
  .zhb-right {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
    max-width: 100%;
  }

  .zhb-an {
    background: linear-gradient(180deg, var(--zhb-bg), var(--zhb-card));
    border: 1px solid var(--zhb-border);
    padding: 18px;
    min-width: 0;
  }

  .zhb-eb {
    font-size: 12px;
    font-weight: 500;
    display: flex;
    gap: 7px;
    align-items: center;
    color: var(--zhb-muted);
  }

  .zhb-eb i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--zhb-accent);
    display: inline-block;
  }

  .zhb-an h2 {
    font-weight: 600;
    font-size: 20px;
    margin: 8px 0 12px;
    letter-spacing: -0.02em;
    color: var(--zhb-text);
  }

  .zhb-sf-stage {
    perspective: 950px;
    margin-bottom: 10px;
    touch-action: pan-y;
  }

  .zhb-sf {
    position: relative;
    min-height: 162px;
    border-radius: 16px;
    transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(var(--tx, 0px), var(--ty, 0px), 0);
    transform-style: preserve-3d;
    transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
    will-change: transform;
  }

  .zhb-sf[data-idle="true"] {
    animation: zhb-ambient-3d 6.5s ease-in-out infinite reverse;
  }

  .zhb-sf:hover {
    transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(var(--tx, 0px), var(--ty, 0px), 8px) scale(1.025);
  }

  .zhb-sc {
    position: relative;
    height: 100%;
    border-radius: 16px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    background: var(--zhb-bg);
    color: var(--zhb-text);
    border: 1px solid var(--zhb-border);
    box-shadow: 0 16px 30px -14px rgba(10, 38, 69, 0.2);
    transform-style: preserve-3d;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .zhb-sf:hover .zhb-sc {
    border-color: rgba(45, 212, 160, 0.35);
    box-shadow: 0 24px 40px -14px rgba(10, 38, 69, 0.26);
  }

  .zhb-s1 {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12.5px;
    font-weight: 600;
  }

  .zhb-up {
    background: #dcfce7;
    color: #1A8A9E;
    border-radius: 999px;
    padding: 2px 9px;
    font-size: 10.5px;
    font-weight: 600;
  }

  .zhb-s2 {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-top: 6px;
  }

  .zhb-s2 b {
    font-size: 25px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }

  .zhb-s2 span {
    font-size: 11px;
    color: var(--zhb-muted);
  }

  .zhb-chips {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 6px;
    margin-top: 8px;
  }

  .zhb-chips span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    text-align: center;
    background: var(--zhb-card);
    border-radius: 8px;
    padding: 6px 6px;
    font-size: 10.5px;
    color: var(--zhb-muted);
    white-space: nowrap;
  }

  .zhb-tg {
    margin-top: auto;
    font-size: 11px;
    color: var(--zhb-muted);
    display: flex;
    justify-content: space-between;
  }

  .zhb-tg b {
    color: var(--zhb-text);
  }

  .zhb-trk {
    height: 4px;
    border-radius: 4px;
    background: var(--zhb-border);
    margin-top: 5px;
    overflow: hidden;
  }

  .zhb-trk i {
    display: block;
    height: 100%;
    width: 78%;
    background: var(--zhb-black);
    border-radius: 4px;
  }

  .zhb-bl {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    padding: 6px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  }

  .zhb-bl:last-child {
    border: 0;
    font-weight: 600;
  }

  .zhb-dash {
    background: var(--zhb-panel);
    border: 1px solid var(--zhb-border);
    border-radius: 16px;
    padding: 12px 14px;
  }

  .zhb-dh {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .zhb-dh strong {
    font-size: 15px;
  }

  .zhb-dh small {
    font-size: 9.5px;
    color: var(--zhb-muted);
    margin-left: 6px;
    letter-spacing: 0.05em;
  }

  .zhb-badge {
    background: var(--zhb-bg);
    border: 1px solid var(--zhb-border);
    border-radius: 999px;
    padding: 3px 9px;
    font-size: 11px;
  }

  .zhb-badge em {
    font-style: normal;
    background: var(--zhb-black);
    color: var(--zhb-onblack);
    border-radius: 999px;
    padding: 1px 6px;
    font-size: 10px;
    margin-left: 4px;
  }

  .zhb-dt {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 11.5px;
    color: var(--zhb-muted);
    margin: 10px 0 8px;
  }

  .zhb-dt span {
    padding-bottom: 4px;
    border-bottom: 1.5px solid transparent;
  }

  .zhb-dt .on {
    color: var(--zhb-text);
    border-bottom-color: var(--zhb-black);
  }

  .zhb-seg {
    display: flex;
    gap: 4px;
    background: var(--zhb-card);
    border-radius: 10px;
    padding: 3px;
    font-size: 11px;
    overflow-x: auto;
    max-width: 100%;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .zhb-seg::-webkit-scrollbar {
    display: none;
  }

  .zhb-seg span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 5px 9px;
    border-radius: 7px;
    color: var(--zhb-muted);
    white-space: nowrap;
  }

  .zhb-seg .on {
    background: var(--zhb-bg);
    color: var(--zhb-text);
  }

  .zhb-cta {
    background: linear-gradient(135deg, #0F2B5E 0%, #1A8A9E 100%);
    color: #ffffff;
    padding: 20px 22px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .zhb-cta h2 {
    font-weight: 600;
    font-size: 20px;
    letter-spacing: -0.02em;
    color: #ffffff;
  }

  .landing-root .zhb-cta p,
  .zhb-cta p {
    font-size: 13.5px;
    margin-top: 6px;
    color: rgba(255, 255, 255, 0.85);
  }

  .landing-root .zhb-cta a.zhb-btn,
  .zhb-cta a.zhb-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 14px;
    min-height: 44px;
    width: fit-content;
    background: #ffffff;
    color: #0F2B5E;
    border-radius: 8px;
    padding: 10px 18px;
    font: 600 13px var(--font-inter), Inter, sans-serif;
    text-decoration: none;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  .zhb-btn:hover {
    transform: translateY(-1px);
  }

  @media (max-width: 640px) {
    .zhb {
      padding: 28px 0 28px;
    }
    .zhb-top {
      margin-bottom: 24px;
      gap: 16px;
    }
    .zhb-feat,
    .zhb-an,
    .zhb-cta {
      padding: 14px;
      border-radius: 20px;
    }
    .zhb-face {
      padding: 14px;
    }
    .zhb-tabs button {
      font-size: 11px;
      padding: 8px 10px;
      min-height: 40px;
    }
    .zhb-dt {
      flex-wrap: wrap;
      gap: 8px 12px;
    }
    .zhb-detail code {
      word-break: break-word;
      overflow-wrap: anywhere;
    }
  }

  @media (max-width: 480px) {
    .zhb-tabs button {
      flex: 1 1 0;
      padding: 7px 6px;
    }
    .zhb-chips {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .zhb-seg {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px;
      overflow-x: visible;
    }
    .zhb-top-cta {
      width: 100%;
    }
    .landing-root .zhb-top-cta a.zhb-cta-dk,
    .landing-root .zhb-top-cta a.zhb-cta-lt {
      flex: 1 1 140px;
      justify-content: center;
      text-align: center;
      white-space: nowrap;
    }
  }

  @media (hover: none) {
    .zhb-live:active,
    .zhb-sf:active {
      transform: scale(0.985);
    }
    .zhb-live:hover,
    .zhb-sf:hover {
      transform: none;
    }
    .zhb-live:hover .zhb-glare,
    .zhb-sf:hover .zhb-glare {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .zhb-stage,
    .zhb-live[data-idle="true"],
    .zhb-sf[data-idle="true"] {
      animation: none;
    }
    .zhb-live,
    .zhb-sf,
    .zhb-glare {
      transition: none;
    }
    .zhb-pill.run i,
    .zhb-step.open .zhb-bar span {
      animation: none;
    }
  }
`;

export default function HomeHeroBento() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [executedTab, setExecutedTab] = useState<number | null>(null);
  const liveRef = useRef<HTMLDivElement>(null);
  const salesRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  const applyTilt = (
    el: HTMLDivElement | null,
    e: React.PointerEvent<HTMLDivElement>,
    intensity = 28
  ) => {
    if (reducedMotionRef.current || !el) return;
    el.dataset.idle = "false";
    const r = e.currentTarget.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    const dx = px - 0.5;
    const dy = py - 0.5;

    // Emphasize corner deflection
    const cornerBoost = 1 + Math.min(0.45, (Math.abs(dx) + Math.abs(dy)) * 0.5);
    el.style.setProperty("--ry", `${(dx * intensity * cornerBoost).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-dy * intensity * cornerBoost).toFixed(2)}deg`);
    el.style.setProperty("--tx", `${(dx * 8).toFixed(2)}px`);
    el.style.setProperty("--ty", `${(dy * 8).toFixed(2)}px`);
    el.style.setProperty("--mx", `${Math.round(px * 100)}%`);
    el.style.setProperty("--my", `${Math.round(py * 100)}%`);

    // Corner proximity weights (0..1) so whichever corner is hovered lights up
    el.style.setProperty("--c-tl", `${Math.max(0, (1 - px * 1.45) * (1 - py * 1.45)).toFixed(2)}`);
    el.style.setProperty("--c-tr", `${Math.max(0, (px * 1.45 - 0.45) * (1 - py * 1.45)).toFixed(2)}`);
    el.style.setProperty("--c-bl", `${Math.max(0, (1 - px * 1.45) * (py * 1.45 - 0.45)).toFixed(2)}`);
    el.style.setProperty("--c-br", `${Math.max(0, (px * 1.45 - 0.45) * (py * 1.45 - 0.45)).toFixed(2)}`);
  };

  const resetTilt = (el: HTMLDivElement | null) => {
    if (!el) return;
    el.dataset.idle = "true";
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
    el.style.setProperty("--c-tl", "0");
    el.style.setProperty("--c-tr", "0");
    el.style.setProperty("--c-bl", "0");
    el.style.setProperty("--c-br", "0");
  };

  return (
    <section
      className="zhb relative overflow-hidden bg-white"
      aria-label="Zobay Ledgers overview"
    >
      {/* Soft blurred rising vertical gradient bars framing the hero on white */}
      <HeroBarsBackground />
      <style dangerouslySetInnerHTML={{ __html: BENTO_STYLES }} />
      <div className="container-x relative z-10">
        <div className="zhb-top">
          <h2>
            Every invoice, tax split, and rupee
            <br />
            <b>accounted for.</b>
          </h2>
          <div className="zhb-top-right">
            <p>
              One workspace for GST invoicing, e-way bills, inventory, and party ledgers—engineered so your team can bill in seconds and stay audit-ready every day.
            </p>
            <div className="zhb-top-cta">
              <a className="zhb-cta-dk" href={appRoute("/register")}>
                Get Started
              </a>
              <a className="zhb-cta-lt" href="#features">
                See the Features
              </a>
            </div>
          </div>
        </div>

        <div className="zhb-grid">
          {/* Left Column: Feature Tabs + 3D Flip Live Collections Card */}
          <div className="zhb-card zhb-feat">
            <div className="zhb-tabs" role="tablist" aria-label="Product areas">
              {HERO_TABS.map((tab, i) => (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === i}
                  onClick={() => {
                    setActiveTab(i);
                    setActiveStep(0);
                    setExecutedTab(null);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              className="zhb-stage"
              onPointerDown={(e) => applyTilt(liveRef.current, e, 28)}
              onPointerMove={(e) => applyTilt(liveRef.current, e, 28)}
              onPointerUp={() => resetTilt(liveRef.current)}
              onPointerCancel={() => resetTilt(liveRef.current)}
              onPointerLeave={() => resetTilt(liveRef.current)}
            >
              <div ref={liveRef} data-idle="true" className="zhb-live">
                <div className="zhb-face">
                  <div className="zhb-glare" aria-hidden="true" />
                  <span className="zhb-corner tl" aria-hidden="true" />
                  <span className="zhb-corner tr" aria-hidden="true" />
                  <span className="zhb-corner bl" aria-hidden="true" />
                  <span className="zhb-corner br" aria-hidden="true" />
                  <div className="zhb-lh zhb-depth-sm">
                    <span className="zhb-lt">
                      <i />
                      LIVE COLLECTIONS
                    </span>
                    <b>Today</b>
                  </div>
                  <div className="zhb-lr zhb-depth-md">
                    <strong>Sharma Traders</strong>
                    <em>+₹84,500</em>
                  </div>
                  <div className="zhb-lr zhb-depth-sm">
                    <span className="zhb-nm">Kapoor &amp; Sons</span>
                    <em>+₹8,250</em>
                  </div>
                  <div className="zhb-hint zhb-depth-sm">
                    <small>14 invoices · ₹1,86,400 collected</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="zhb-who">
              <span className="zhb-av" />
              <strong>Owner</strong> Sent
            </div>
            <div className="zhb-bubble">{HERO_TABS[activeTab].msg}</div>
            <div className="zhb-cap">{HERO_TABS[activeTab].caption}</div>
          </div>

          {/* Middle Column: Animated 3-Step Pipeline */}
          <div className="zhb-steps">
            {HERO_TABS[activeTab].steps.map((step, i) => {
              const isExecuted = executedTab === activeTab;
              const isOpen = i === activeStep || (step.hasDetail && isExecuted);
              const isDone = i < activeStep || (step.hasDetail && isExecuted);
              const pillClass = isDone ? "zhb-pill done" : isOpen ? "zhb-pill run" : "zhb-pill";
              const pillText = isDone ? "Done" : isOpen ? "Executing" : "Waiting";
              const detail = HERO_TABS[activeTab].detail;

              return (
                <div
                  key={`${HERO_TABS[activeTab].label}-${step.idx}`}
                  className={`zhb-step ${isOpen ? "open" : ""} ${isDone ? "done" : ""}`}
                  onClick={() => setActiveStep(i)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="zhb-row">
                    <div>
                      <div className="zhb-idx">{step.idx}</div>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                    <span className={pillClass}>
                      <i />
                      {pillText}
                    </span>
                  </div>
                  {step.hasDetail && (
                    <div className="zhb-detail">
                      <b>{detail.checkTitle}</b>
                      {detail.checkDesc}
                      <b>{detail.actionTitle}</b>
                      <code>{detail.code}</code>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveStep(2);
                          setExecutedTab(activeTab);
                        }}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          marginTop: "6px",
                          marginBottom: "4px",
                          padding: "4px 10px",
                          borderRadius: "6px",
                          border: "1px solid #D5DEEC",
                          background: isExecuted ? "#1A8A9E" : "#0F2B5E",
                          color: "#ffffff",
                          fontSize: "11px",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        {isExecuted ? "Executed ✓" : "Execute"}
                      </button>
                      <div>{isExecuted ? detail.doneStatus : detail.execStatus}</div>
                      <div className="zhb-bar">
                        <span style={isExecuted ? { width: "100%", animation: "none" } : undefined} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Live Analytics Flip Card + Dashboard + Dark CTA */}
          <div className="zhb-right">
            <div className="zhb-card zhb-an">
              <div className="zhb-eb">
                <i />
                Live analytics
              </div>
              <h2>See every rupee as it happens.</h2>

              <div
                className="zhb-sf-stage"
                onPointerDown={(e) => applyTilt(salesRef.current, e, 24)}
                onPointerMove={(e) => applyTilt(salesRef.current, e, 24)}
                onPointerUp={() => resetTilt(salesRef.current)}
                onPointerCancel={() => resetTilt(salesRef.current)}
                onPointerLeave={() => resetTilt(salesRef.current)}
              >
                <div ref={salesRef} data-idle="true" className="zhb-sf">
                  <div className="zhb-sc">
                    <div className="zhb-glare" aria-hidden="true" />
                    <span className="zhb-corner tl" aria-hidden="true" />
                    <span className="zhb-corner tr" aria-hidden="true" />
                    <span className="zhb-corner bl" aria-hidden="true" />
                    <span className="zhb-corner br" aria-hidden="true" />
                    <div className="zhb-s1 zhb-depth-sm">
                      <span>Today’s sales</span>
                      <span className="zhb-up">+18.4%</span>
                    </div>
                    <div className="zhb-s2 zhb-depth-md">
                      <b>₹2,48,500</b>
                      <span>This month</span>
                    </div>
                    <div className="zhb-chips zhb-depth-sm">
                      <span>Invoice</span>
                      <span>Quote</span>
                      <span>Purchase</span>
                      <span>Reports</span>
                    </div>
                    <div className="zhb-tg zhb-depth-sm">
                      <span>Monthly target</span>
                      <b>78%</b>
                    </div>
                    <div className="zhb-trk zhb-depth-sm">
                      <i />
                    </div>
                  </div>
                </div>
              </div>

              <div className="zhb-dash">
                <div className="zhb-dh">
                  <div>
                    <strong>Zobay</strong>
                    <small>LEDGERS</small>
                  </div>
                  <span className="zhb-badge">
                    Pending bills<em>12</em>
                  </span>
                </div>
                <div className="zhb-dt">
                  <span>Overview</span>
                  <span className="on">Trends</span>
                  <span>Parties</span>
                  <span>Stock</span>
                  <span>GST</span>
                </div>
                <div className="zhb-seg">
                  <span className="on">Invoices</span>
                  <span>Collections</span>
                  <span>Purchases</span>
                  <span>E-way bills</span>
                </div>
              </div>
            </div>

            <div className="zhb-card zhb-cta">
              <h2>Put Zobay to work on your books.</h2>
              <p>See it run on your own invoices.</p>
              <a className="zhb-btn" href={appRoute("/register")} style={{ color: "#0F2B5E" }}>
                Get Started &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
