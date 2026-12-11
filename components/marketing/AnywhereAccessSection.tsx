"use client";

import React from "react";
import {
  ArrowRight,
  Bell,
  Clock,
  Download,
  FileText,
  Home,
  LayoutGrid,
  MonitorSmartphone,
  Plus,
  Receipt,
  RefreshCw,
  User,
  Users,
  Wallet,
  BarChart3,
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
              <div className="abk-pscreen">
                <div className="abk-notch" />
                <div className="abk-ptop">
                  <div className="abk-sbar">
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

                  <div className="abk-ahead">
                    <span className="abk-av">ST</span>
                    <span>
                      <small>Good morning</small>
                      <b>Sample Traders</b>
                    </span>
                    <span className="abk-bell">
                      <Bell size={13} strokeWidth={2} />
                      <i />
                    </span>
                  </div>

                  <div className="abk-bal">
                    <small>Net receivable</small>
                    <div className="abk-big">₹86,300</div>
                    <div className="abk-split">
                      <span>
                        To collect
                        <b>₹1,24,500</b>
                      </span>
                      <span>
                        To pay
                        <b>₹38,200</b>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="abk-quick">
                  <span>
                    <em>
                      <FileText size={14} strokeWidth={2} />
                    </em>
                    Invoice
                  </span>
                  <span>
                    <em>
                      <Wallet size={14} strokeWidth={2} />
                    </em>
                    Receive
                  </span>
                  <span>
                    <em>
                      <Receipt size={14} strokeWidth={2} />
                    </em>
                    Expense
                  </span>
                  <span>
                    <em>
                      <User size={14} strokeWidth={2} />
                    </em>
                    Party
                  </span>
                </div>

                <div className="abk-psec">
                  Recent invoices
                  <span className="abk-psec-link">See all</span>
                </div>

                <div className="abk-txns">
                  <div className="abk-txn">
                    <span className="abk-ta">ST</span>
                    <span className="abk-tn">
                      <b>Sample Traders</b>
                      <small>INV-0042 · Today</small>
                    </span>
                    <span className="abk-tr">
                      <b>₹56,640</b>
                      <i className="abk-st paid">Paid</i>
                    </span>
                  </div>

                  <div className="abk-txn">
                    <span className="abk-ta">DE</span>
                    <span className="abk-tn">
                      <b>Demo Enterprises</b>
                      <small>INV-0041 · 2d ago</small>
                    </span>
                    <span className="abk-tr">
                      <b>₹21,240</b>
                      <i className="abk-st due">Due soon</i>
                    </span>
                  </div>

                  <div className="abk-txn">
                    <span className="abk-ta">TI</span>
                    <span className="abk-tn">
                      <b>Test Industries</b>
                      <small>INV-0038 · 9d ago</small>
                    </span>
                    <span className="abk-tr">
                      <b>₹42,480</b>
                      <i className="abk-st over">Overdue</i>
                    </span>
                  </div>
                </div>

                <div className="abk-tabbar">
                  <span className="on">
                    <Home size={14} strokeWidth={2} />
                    Home
                  </span>
                  <span>
                    <FileText size={14} strokeWidth={2} />
                    Bills
                  </span>
                  <span className="abk-fab-wrap">
                    <em className="abk-fab">
                      <Plus size={16} strokeWidth={2.6} />
                    </em>
                  </span>
                  <span>
                    <BarChart3 size={14} strokeWidth={2} />
                    Reports
                  </span>
                  <span>
                    <LayoutGrid size={14} strokeWidth={2} />
                    More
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
