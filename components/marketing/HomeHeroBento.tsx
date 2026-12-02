"use client";

import React, { useEffect, useRef, useState } from "react";
import { appRoute } from "@/lib/appUrl";

const HERO_TABS = [
  {
    label: "Invoicing",
    msg: "Create a GST invoice for Sharma Traders, ₹24,500.",
  },
  {
    label: "Inventory",
    msg: "Which items are running low in the godown?",
  },
  {
    label: "Ledgers",
    msg: "Show Kapoor & Sons’ outstanding balance.",
  },
  {
    label: "GST",
    msg: "What is my GST payable this month?",
  },
] as const;

const AGENT_STEPS = [
  {
    idx: "01 / 05",
    title: "Invoice agent",
    desc: "Created INV-2041 for Sharma Traders.",
    hasDetail: false,
  },
  {
    idx: "02 / 05",
    title: "GST agent",
    desc: "Split 18% into CGST and SGST.",
    hasDetail: false,
  },
  {
    idx: "03 / 05",
    title: "E-way bill agent",
    desc: "Generates the bill for the transport.",
    hasDetail: true,
  },
  {
    idx: "04 / 05",
    title: "Stock agent",
    desc: "Reduces stock for every item sold.",
    hasDetail: false,
  },
  {
    idx: "05 / 05",
    title: "Ledger agent",
    desc: "Posts the entry to the party ledger.",
    hasDetail: false,
  },
] as const;

const BENTO_STYLES = `
  .zhb {
    --zhb-bg: #ffffff;
    --zhb-card: #f5f5f7;
    --zhb-mid: #ececf0;
    --zhb-dark: #101114;
    --zhb-border: #d9dce3;
    --zhb-text: #101114;
    --zhb-muted: #4b5563;
    --zhb-black: #101114;
    --zhb-accent: #16a34a;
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

  .zhb-top h1 {
    font-weight: 500;
    font-size: clamp(26px, 2.8vw, 38px);
    letter-spacing: -0.03em;
    line-height: 1.12;
    max-width: 680px;
    color: #374151;
    margin: 0;
  }

  .zhb-top h1 b {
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
    background: #101114;
    color: #ffffff;
    border-radius: 999px;
    padding: 9px 18px;
    font: 500 13px var(--font-inter), Inter, sans-serif;
    text-decoration: none;
    transition: background 0.2s ease, transform 0.2s ease;
  }

  .landing-root .zhb-top-cta a.zhb-cta-dk:hover {
    background: #23252c;
    transform: translateY(-1px);
  }

  .landing-root .zhb-top-cta a.zhb-cta-lt {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: #ffffff;
    color: #101114;
    border: 1px solid var(--zhb-border);
    border-radius: 999px;
    padding: 9px 18px;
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
    grid-template-columns: 4fr 3.5fr 4.5fr;
    gap: 14px;
    align-items: stretch;
  }

  @media (max-width: 980px) {
    .zhb-grid {
      grid-template-columns: 1fr;
    }
  }

  .zhb-card {
    border-radius: 24px;
    position: relative;
  }

  /* Left feature card */
  .zhb-feat {
    background: linear-gradient(180deg, #f3f3f6 0%, #dcdce2 100%);
    border: 1px solid var(--zhb-border);
    padding: 18px;
    display: flex;
    flex-direction: column;
    color: var(--zhb-text);
  }

  .zhb-tabs {
    display: flex;
    gap: 2px;
    background: rgba(255, 255, 255, 0.72);
    border: 1px solid var(--zhb-border);
    border-radius: 999px;
    padding: 3px;
  }

  .zhb-tabs button {
    flex: 1;
    border: 0;
    background: none;
    font: 500 12px var(--font-inter), Inter, sans-serif;
    padding: 7px 4px;
    border-radius: 999px;
    color: var(--zhb-muted);
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  }

  .zhb-tabs button[aria-selected="true"] {
    background: #ffffff;
    color: var(--zhb-text);
    box-shadow: 0 1px 3px rgba(16, 17, 20, 0.08);
  }

  .zhb-tabs button:focus-visible,
  .zhb-btn:focus-visible {
    outline: 2px solid var(--zhb-dark);
    outline-offset: 2px;
  }

  .zhb-stage {
    perspective: 950px;
    width: min(300px, 90%);
    margin: auto;
    padding: 12px 0;
    animation: zhb-float 5s ease-in-out infinite;
  }

  @keyframes zhb-float {
    50% {
      transform: translateY(-5px);
    }
  }

  .zhb-live {
    position: relative;
    height: 168px;
    border-radius: 18px;
    transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(var(--tx, 0px), var(--ty, 0px), 0);
    transform-style: preserve-3d;
    transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
    will-change: transform;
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
    box-shadow: 0 20px 36px -16px rgba(16, 17, 20, 0.22);
    transform-style: preserve-3d;
    overflow: hidden;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .zhb-live:hover .zhb-face {
    border-color: rgba(59, 108, 246, 0.35);
    box-shadow: 0 28px 48px -16px rgba(16, 17, 20, 0.28);
  }

  .zhb-glare {
    position: absolute;
    inset: 0;
    pointer-events: none;
    border-radius: inherit;
    opacity: 0;
    background: radial-gradient(
      260px circle at var(--mx, 50%) var(--my, 50%),
      rgba(59, 108, 246, 0.16),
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
    border-color: #3b6cf6;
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
    background: #16a34a;
    display: inline-block;
  }

  .zhb-lh b {
    color: #15803d;
    font-weight: 600;
  }

  .zhb-lr {
    display: flex;
    justify-content: space-between;
    align-items: center;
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
    color: #15803d;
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
    color: var(--zhb-text);
  }

  .zhb-who {
    display: flex;
    gap: 8px;
    align-items: center;
    font-size: 11.5px;
    padding-top: 14px;
    color: var(--zhb-muted);
  }

  .zhb-who strong {
    color: var(--zhb-text);
  }

  .zhb-av {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: rgba(16, 17, 20, 0.14);
    display: inline-block;
  }

  .zhb-bubble {
    margin-top: 8px;
    border: 1px solid var(--zhb-border);
    background: rgba(255, 255, 255, 0.85);
    border-radius: 12px;
    padding: 11px 14px;
    font-size: 13px;
    line-height: 1.45;
    min-height: 46px;
    color: var(--zhb-text);
  }

  .zhb-cap {
    font-size: 11.5px;
    color: var(--zhb-muted);
    margin-top: 10px;
  }

  /* Middle steps column */
  .zhb-steps {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .zhb-step {
    background: var(--zhb-card);
    border-radius: 20px;
    padding: 12px 16px;
    border: 1px solid var(--zhb-border);
    transition: background 0.3s ease;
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
    gap: 5px;
    align-items: center;
    background: var(--zhb-bg);
    border: 1px solid var(--zhb-border);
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
    background: var(--zhb-bg);
    border: 1px solid var(--zhb-border);
    border-radius: 12px;
    padding: 10px 12px;
    font-size: 11.5px;
    color: var(--zhb-muted);
    opacity: 0.72;
    transition: opacity 0.25s ease, border-color 0.25s ease;
  }

  .zhb-step.open .zhb-detail {
    opacity: 1;
    border-color: #d4d4dc;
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
  }

  .zhb-an {
    background: linear-gradient(180deg, var(--zhb-bg), var(--zhb-card));
    border: 1px solid var(--zhb-border);
    padding: 18px;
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
  }

  .zhb-sf {
    position: relative;
    height: 162px;
    border-radius: 16px;
    transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(var(--tx, 0px), var(--ty, 0px), 0);
    transform-style: preserve-3d;
    transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
    will-change: transform;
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
    box-shadow: 0 16px 30px -14px rgba(16, 17, 20, 0.2);
    transform-style: preserve-3d;
    overflow: hidden;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .zhb-sf:hover .zhb-sc {
    border-color: rgba(59, 108, 246, 0.35);
    box-shadow: 0 24px 40px -14px rgba(16, 17, 20, 0.26);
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
    color: #15803d;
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
    display: flex;
    gap: 6px;
    margin-top: 8px;
  }

  .zhb-chips span {
    flex: 1;
    text-align: center;
    background: var(--zhb-card);
    border-radius: 8px;
    padding: 6px 0;
    font-size: 10.5px;
    color: var(--zhb-muted);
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
    gap: 16px;
    font-size: 11.5px;
    color: var(--zhb-muted);
    margin: 10px 0 8px;
  }

  .zhb-dt .on {
    color: var(--zhb-text);
    border-bottom: 1.5px solid var(--zhb-black);
    padding-bottom: 4px;
  }

  .zhb-seg {
    display: flex;
    gap: 4px;
    background: var(--zhb-card);
    border-radius: 10px;
    padding: 3px;
    font-size: 11px;
    overflow-x: auto;
  }

  .zhb-seg span {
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
    background: var(--zhb-dark);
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
    width: fit-content;
    background: #ffffff;
    color: #101114;
    border-radius: 999px;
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
      padding: 36px 0 32px;
    }
    .zhb-top {
      margin-bottom: 28px;
      gap: 18px;
    }
    .zhb-feat,
    .zhb-an,
    .zhb-cta {
      padding: 16px;
      border-radius: 20px;
    }
    .zhb-tabs button {
      font-size: 11px;
      padding: 7px 2px;
    }
    .zhb-dt {
      flex-wrap: wrap;
      gap: 8px 12px;
    }
    .zhb-detail code {
      word-break: break-word;
    }
  }

  @media (hover: none) {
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
    .zhb-stage {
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
  const liveRef = useRef<HTMLDivElement>(null);
  const salesRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % AGENT_STEPS.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  const applyTilt = (
    el: HTMLDivElement | null,
    e: React.PointerEvent<HTMLDivElement>,
    intensity = 28
  ) => {
    if (reducedMotionRef.current || !el) return;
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
    <section className="zhb bg-white" aria-label="Zobay Ledgers overview">
      <style dangerouslySetInnerHTML={{ __html: BENTO_STYLES }} />
      <div className="container-x">
        <div className="zhb-top">
          <h1>
            Every invoice, tax split, and rupee
            <br />
            <b>accounted for.</b>
          </h1>
          <div className="zhb-top-right">
            <p>
              One workspace for GST invoicing, e-way bills, inventory, and party ledgers—engineered so your team can bill in seconds and stay audit-ready every day.
            </p>
            <div className="zhb-top-cta">
              <a className="zhb-cta-dk" href={appRoute("/register")}>
                Get Started
              </a>
              <a className="zhb-cta-lt" href="#how" data-scroll="how">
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
                  onClick={() => setActiveTab(i)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              className="zhb-stage"
              onPointerMove={(e) => applyTilt(liveRef.current, e, 28)}
              onPointerLeave={() => resetTilt(liveRef.current)}
            >
              <div ref={liveRef} className="zhb-live">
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
                    <em>+₹24,500</em>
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
            <div className="zhb-cap">Step 3 of 5 · E-way bill · Execute</div>
          </div>

          {/* Middle Column: Animated 5-Step Agent Pipeline */}
          <div className="zhb-steps">
            {AGENT_STEPS.map((step, i) => {
              const isOpen = i === activeStep;
              const isDone = i < activeStep;
              const pillClass = isDone ? "zhb-pill done" : isOpen ? "zhb-pill run" : "zhb-pill";
              const pillText = isDone ? "Done" : isOpen ? "Executing" : "Waiting";

              return (
                <div key={step.idx} className={`zhb-step ${isOpen ? "open" : ""} ${isDone ? "done" : ""}`}>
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
                      <b>Check the invoice</b>
                      Value is above ₹50,000, so an e-way bill is required.
                      <b>Generate the bill</b>
                      <code>{"ewaybill.generate\ninvoice: INV-2041 · vehicle: KA-01-AB-1234"}</code>
                      <b>Execute</b>
                      Sending to the GST portal
                      <div className="zhb-bar">
                        <span />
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
                onPointerMove={(e) => applyTilt(salesRef.current, e, 24)}
                onPointerLeave={() => resetTilt(salesRef.current)}
              >
                <div ref={salesRef} className="zhb-sf">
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
              <a className="zhb-btn" href={appRoute("/register")} style={{ color: "#101114" }}>
                Get Started &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
