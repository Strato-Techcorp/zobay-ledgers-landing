"use client";

import React from "react";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  Clock,
  Download,
  FileText,
  Home,
  MonitorSmartphone,
  Package,
  Plus,
  Receipt,
  RefreshCw,
  TrendingUp,
  Users,
} from "lucide-react";
import { appRoute } from "@/lib/appUrl";
import ZobayLogo from "./ZobayLogo";

const FEATURES = [
  {
    icon: MonitorSmartphone,
    bold: "Web, Windows, Android & iOS",
    rest: " — one account on all of them",
  },
  {
    icon: RefreshCw,
    bold: "Live sync",
    rest: " — changes show everywhere in seconds",
  },
  {
    icon: Clock,
    bold: "Your numbers, any time",
    rest: " — sales, dues and stock on demand",
  },
  {
    icon: Users,
    bold: "Team access",
    rest: " — add staff with the right permissions",
  },
] as const;

export default function AnywhereAccessSection() {
  return (
    <section className="abk-section" aria-labelledby="abk-heading">
      <div className="container-x">
        <div className="abk-wrap">
          <div className="abk-copy">
            <span className="abk-pill">
              <i />
              Zobay Ledgers · Anywhere access
            </span>

            <h2 id="abk-heading" className="abk-title">
              Your books, wherever business <em>takes you</em>
            </h2>

            <p className="abk-lead">
              In the office, at a client&apos;s site or on the road. Raise an invoice on your
              phone, check reports on the web, and every entry stays in step across your devices.
            </p>

            <ul className="abk-features">
              {FEATURES.map(({ icon: Icon, bold, rest }) => (
                <li key={bold}>
                  <span className="abk-ico" aria-hidden="true">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span>
                    <b>{bold}</b>
                    {rest}
                  </span>
                </li>
              ))}
            </ul>

            <div className="abk-ctas">
              <a className="abk-btn abk-btn-primary" href={appRoute("/register")}>
                Start for free
                <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <a className="abk-btn abk-btn-secondary" href={appRoute("/register")}>
                <Download size={18} strokeWidth={2.2} aria-hidden="true" />
                Download the app
              </a>
            </div>
          </div>

          <div className="abk-visual" aria-hidden="true">
            <div className="abk-blob" />

            <div className="abk-laptop">
              <div className="abk-screen">
                <div className="abk-side">
                  <div className="abk-brand">
                    <ZobayLogo variant="dark" size="sm" />
                  </div>
                  <div className="abk-nav">Dashboard</div>
                  <div className="abk-nav on">Invoices</div>
                  <div className="abk-nav">Parties</div>
                  <div className="abk-nav">Expenses</div>
                  <div className="abk-nav">Inventory</div>
                  <div className="abk-nav">Reports</div>
                </div>

                <div className="abk-main">
                  <div className="abk-mhead">
                    <b>Invoice INV-0042</b>
                    <span className="abk-mhead-chips">
                      <span className="abk-chip o">Share PDF</span>
                      <span className="abk-chip f">Record payment</span>
                    </span>
                  </div>

                  <div className="abk-inv">
                    <div className="abk-meta">
                      <span>
                        <strong>Billed to</strong>
                        Sample Traders Pvt Ltd
                      </span>
                      <span>
                        <strong>Due date</strong>
                        20 Dec 2026
                      </span>
                      <span className="abk-st paid" style={{ alignSelf: "center" }}>
                        ✓ Paid
                      </span>
                    </div>

                    <div className="abk-tbl">
                      <span className="h">Item</span>
                      <span className="h">Qty</span>
                      <span className="h">Rate</span>
                      <span className="h r">Amount</span>

                      <span>Consulting hours</span>
                      <span>12</span>
                      <span>₹2,500</span>
                      <span className="r">₹30,000</span>

                      <span>Annual support plan</span>
                      <span>1</span>
                      <span>₹18,000</span>
                      <span className="r">₹18,000</span>

                      <span>GST @ 18%</span>
                      <span />
                      <span />
                      <span className="r">₹8,640</span>
                    </div>

                    <div className="abk-total">
                      Total <b>₹56,640</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="abk-base" />

            <div className="abk-phone">
              <div className="abk-pscreen abk-pscreen-light">
                <div className="abk-notch" />
                <div className="abk-sbar abk-sbar-light">
                  9:41
                  <span className="abk-si">
                    <svg viewBox="0 0 16 12">
                      <rect x="0" y="8" width="3" height="4" rx="1" />
                      <rect x="4.5" y="5" width="3" height="7" rx="1" />
                      <rect x="9" y="2" width="3" height="10" rx="1" />
                    </svg>
                    <svg viewBox="0 0 16 12">
                      <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.5 6.9a6.4 6.4 0 0 1 9 0l-1.4 1.4a4.4 4.4 0 0 0-6.2 0zM1 4.4a9.9 9.9 0 0 1 14 0l-1.4 1.4a7.9 7.9 0 0 0-11.2 0z" />
                    </svg>
                    <svg viewBox="0 0 24 12">
                      <rect x=".5" y=".5" width="20" height="11" rx="3" fill="none" stroke="currentColor" />
                      <rect x="2.5" y="2.5" width="14" height="7" rx="1.5" />
                      <rect x="21.5" y="4" width="2" height="4" rx="1" />
                    </svg>
                  </span>
                </div>

                <div className="abk-phead">
                  <div className="abk-phead-brand">
                    <img src="/icon.svg" alt="Zobay Ledgers" width={18} height={18} className="abk-phead-logo" />
                    <span>
                      <b>Zobay Ledgers</b>
                      <small>Mehta Trading Co. <ChevronDown size={7} strokeWidth={2.5} className="inline" /></small>
                    </span>
                  </div>
                  <span className="abk-pbell">
                    <Bell size={12} strokeWidth={2} />
                    <i />
                  </span>
                </div>

                <div className="abk-pov-head">
                  <div>
                    <b>Business overview</b>
                    <small>September 2026</small>
                  </div>
                  <span className="abk-psep">
                    Sep <ChevronDown size={8} strokeWidth={2.2} />
                  </span>
                </div>

                <div className="abk-pcard-navy">
                  <div className="abk-pcard-top">
                    <div>
                      <small>Outstanding invoices</small>
                      <div className="abk-pcard-val">₹84,250</div>
                    </div>
                    <span className="abk-pcard-ico">
                      <FileText size={11} strokeWidth={2} />
                    </span>
                  </div>
                  <div className="abk-pcard-foot">5 unpaid invoices</div>
                </div>

                <div className="abk-pmetrics">
                  <div className="abk-pmetric">
                    <div className="abk-pmetric-top">
                      <span>Collected</span>
                      <TrendingUp size={10} strokeWidth={2.2} className="text-[#16845B]" />
                    </div>
                    <b>₹1,42,800</b>
                  </div>
                  <div className="abk-pmetric">
                    <div className="abk-pmetric-top">
                      <span>GST payable</span>
                      <Receipt size={10} strokeWidth={2} className="text-[#D4553F]" />
                    </div>
                    <b>₹12,860</b>
                  </div>
                </div>

                <div className="abk-psec abk-psec-act">
                  Recent activity
                  <span className="abk-psec-view">View all →</span>
                </div>

                <div className="abk-ptxns">
                  <div className="abk-ptxn">
                    <span className="abk-ptxn-ico green">
                      <Check size={10} strokeWidth={2.5} />
                    </span>
                    <span className="abk-tn">
                      <b>Patel Hardware</b>
                      <small>INV-1048 · Paid</small>
                    </span>
                    <span className="abk-ptxn-amt green">+₹24,500</span>
                  </div>

                  <div className="abk-ptxn">
                    <span className="abk-ptxn-ico red">
                      <Receipt size={10} strokeWidth={2} />
                    </span>
                    <span className="abk-tn">
                      <b>Kiran Electricals</b>
                      <small>INV-1049 · Sent</small>
                    </span>
                    <span className="abk-ptxn-amt">₹18,400</span>
                  </div>

                  <div className="abk-ptxn">
                    <span className="abk-ptxn-ico amber">
                      <Clock size={10} strokeWidth={2} />
                    </span>
                    <span className="abk-tn">
                      <b>Omkar Supplies</b>
                      <small>INV-1036 · Overdue</small>
                    </span>
                    <span className="abk-ptxn-amt">₹18,400</span>
                  </div>
                </div>

                <div className="abk-ptabbar">
                  <span className="on">
                    <em className="abk-ptab-pill">
                      <Home size={11} strokeWidth={2.2} />
                    </em>
                    Home
                  </span>
                  <span>
                    <FileText size={11} strokeWidth={1.9} />
                    Invoices
                  </span>
                  <span>
                    <em className="abk-ptab-new">
                      <Plus size={12} strokeWidth={2.5} />
                    </em>
                    <b>New</b>
                  </span>
                  <span>
                    <Package size={11} strokeWidth={1.9} />
                    Inventory
                  </span>
                  <span>
                    <Users size={11} strokeWidth={1.9} />
                    Parties
                  </span>
                </div>
                <div className="abk-home-ind" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
