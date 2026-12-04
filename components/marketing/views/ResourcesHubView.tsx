"use client";

import React, { useEffect, useRef, useState } from "react";
import { appRoute } from "@/lib/appUrl";
import {
  ArrowRight,
  Clock,
  FileText,
  Files,
  LifeBuoy,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import TerracottaCtaBanner from "../TerracottaCtaBanner";
import PageInteractiveHero from "../PageInteractiveHero";

interface ResourcesHubViewProps {
  onNavigate: (page: string, sec?: string) => void;
  onOpenModal: (tag: string, title: string, content: React.ReactNode) => void;
  activeSec: string;
}

const RESOURCES_TABS = [
  { id: "blog", label: "Blog", icon: FileText },
  { id: "templates", label: "Invoice Templates", icon: Files },
  { id: "gstguide", label: "GST Guide", icon: ShieldCheck },
  { id: "help", label: "Help Centre", icon: LifeBuoy },
] as const;

type ResourcesTabId = (typeof RESOURCES_TABS)[number]["id"];

function resolveTab(sec: string): ResourcesTabId {
  return RESOURCES_TABS.some((t) => t.id === sec) ? (sec as ResourcesTabId) : "blog";
}

const BLOG_CATEGORIES = ["All", "GST", "Accounting", "Inventory", "Productivity"] as const;

const BLOG_POSTS = [
  {
    cat: "GST",
    meta: "GST · 5 min read",
    title: "GST Invoicing Basics Every Shop Owner Should Know",
    img: "/images/people/blog-gst.jpg",
    alt: "GST",
    ph: "a",
    body: [
      "Every GST-registered business must issue a tax invoice that includes your GSTIN, a sequential invoice number, the customer's billing state, and HSN/SAC codes for each item.",
      "For sales within the same state, tax splits equally into CGST and SGST. For interstate sales, a single IGST rate applies—Zobay Ledgers detects this automatically from the customer's state.",
      "Keeping sequential invoice numbers and clean tax splits ensures your GSTR-1 and GSTR-3B exports match your books without manual month-end rework.",
    ],
  },
  {
    cat: "Accounting",
    meta: "Accounting · 4 min read",
    title: "7 Simple Ways to Take Control of Your Cash Flow",
    img: "/images/people/blog-cashflow.jpg",
    alt: "Accounting",
    ph: "b",
    body: [
      "Cash flow problems usually start with delayed invoicing and untracked customer dues—not a lack of sales. Send invoices the moment goods ship and include a direct UPI payment link.",
      "Review your party ageing report every Monday so 30-day and 60-day overdue balances get polite reminders before they turn into bad debts.",
      "Matching supplier due dates with incoming customer receipts keeps your working capital predictable even during seasonal peaks.",
    ],
  },
  {
    cat: "Inventory",
    meta: "Inventory · 6 min read",
    title: "How to Stop Running Out of Your Best-Selling Items",
    img: "/images/people/blog-inventory.jpg",
    alt: "Inventory",
    ph: "c",
    body: [
      "Stock-outs on fast-moving SKUs cost you both immediate sales and repeat customers. Set a minimum reorder threshold for your top 20% revenue-generating items based on supplier lead time.",
      "When every sale and purchase automatically adjusts stock levels in real time, you spot low-stock items days before the shelf actually empties.",
      "Convert low-stock alerts directly into purchase orders so your team never has to count shelves manually before reordering.",
    ],
  },
  {
    cat: "Productivity",
    meta: "Productivity · 3 min read",
    title: "Create a Professional Invoice in Under a Minute",
    img: "/images/people/manufacturing-head.jpg",
    alt: "Customer Story",
    ph: "d",
    body: [
      "Saved customer profiles, pre-filled HSN codes, and item price lists eliminate repetitive typing at the billing counter.",
      "Pick a party, add line items by name or barcode, and let Zobay Ledgers calculate discounts, round-offs, and GST splits automatically.",
      "Share the finished PDF directly on WhatsApp or email in one click so customers receive their bill before they leave the counter.",
    ],
  },
  {
    cat: "GST",
    meta: "GST · 5 min read",
    title: "E-way Bills Explained in Plain Language",
    img: "/images/people/business-growth.jpg",
    alt: "Customer Story",
    ph: "e",
    body: [
      "Under GST Rule 138, an e-way bill is generally required when moving goods worth more than ₹50,000 in a single consignment.",
      "It records the invoice number, HSN summary, consignment value, transporter ID, and vehicle registration number before dispatch.",
      "Instead of re-entering invoice lines on the portal, Zobay Ledgers pre-fills Part A and Part B from your saved tax invoice.",
    ],
  },
  {
    cat: "Accounting",
    meta: "Accounting · 4 min read",
    title: "Moving from Paper Registers to Digital Books",
    img: "/images/people/retail-owner.jpg",
    alt: "Customer Story",
    ph: "a",
    body: [
      "Paper registers are easy to start with, but calculating monthly profit, party balances, and GST input credit by hand takes hours every week.",
      "Start by importing your active customer list and opening balances—you do not need years of historical entries to switch.",
      "Once daily sales and expenses are recorded digitally, your cash book, party ledgers, and P&L stay up to date automatically.",
    ],
  },
  {
    cat: "Productivity",
    meta: "Productivity · 4 min read",
    title: "Quotation to Invoice: A Faster Way to Close Sales",
    img: "/images/people/wholesale-trader.jpg",
    alt: "Customer Story",
    ph: "b",
    body: [
      "Wholesale and service businesses often send multiple revisions before a buyer confirms an order. Tracking estimates in scattered chats leads to pricing mistakes.",
      "Create a clean quotation with validity dates and itemized GST, then convert the approved quote into a tax invoice in a single click.",
      "All quantities, rates, and customer details carry over intact, cutting order-to-dispatch time in half.",
    ],
  },
  {
    cat: "Inventory",
    meta: "Inventory · 5 min read",
    title: "Reading Your Stock Report Without Being an Accountant",
    img: "/images/people/blog-inventory.jpg",
    alt: "Inventory",
    ph: "c",
    body: [
      "A useful stock report answers three simple questions: what is selling fast, what is tying up cash on the shelf, and what needs reordering today.",
      "Compare purchase value against current stock-in-hand to identify slow-moving items you can bundle or discount.",
      "Keeping item categories clean lets you check godown value and gross margins in seconds from your phone.",
    ],
  },
  {
    cat: "GST",
    meta: "GST · 6 min read",
    title: "Input Tax Credit: Common Mistakes and How to Avoid Them",
    img: "/images/people/manufacturing-head.jpg",
    alt: "Customer Story",
    ph: "d",
    body: [
      "Input Tax Credit (ITC) reduces the GST you pay by offsetting the tax already paid on eligible business purchases.",
      "Common reasons ITC gets blocked include missing supplier GSTINs, mismatched invoice dates, or claiming credit on ineligible personal expenses.",
      "Recording every purchase bill with the supplier's GSTIN and reconciling against GSTR-2B each month protects your cash from surprise tax demands.",
    ],
  },
];

const INVOICE_TEMPLATES = [
  {
    title: "Classic Tax Invoice",
    desc: "A clean, traditional layout.",
    docNo: "Invoice #INV-1042",
    status: "Paid",
    statusClass: "chip",
    items: [
      { label: "Cotton shirts × 20", amount: "₹12,000" },
      { label: "Denim × 10", amount: "₹9,500" },
    ],
    taxLabel: "GST 12%",
    taxAmount: "₹2,580",
    total: "₹24,080",
    note: "Includes GSTIN header, HSN summary, CGST/SGST split, and authorized signatory block.",
  },
  {
    title: "Modern Tax Invoice",
    desc: "Bold headings and generous spacing.",
    docNo: "Invoice #INV-1048",
    status: "Paid · UPI",
    statusClass: "chip",
    items: [
      { label: "Linen kurta × 15", amount: "₹18,000" },
      { label: "Cotton trousers × 12", amount: "₹14,400" },
    ],
    taxLabel: "CGST 6% + SGST 6%",
    taxAmount: "₹3,888",
    total: "₹36,288",
    note: "Contemporary layout with embedded UPI QR code, itemized tax breakdown, and payment terms.",
  },
  {
    title: "Proforma Invoice",
    desc: "For advance billing and approvals.",
    docNo: "Proforma #PI-118",
    status: "Awaiting Approval",
    statusClass: "chip b",
    items: [
      { label: "Bulk packaging boxes × 500", amount: "₹25,000" },
      { label: "Custom print setup", amount: "₹3,500" },
    ],
    taxLabel: "IGST 18%",
    taxAmount: "₹5,130",
    total: "₹33,630",
    note: "Used to confirm order value and advance payment before final tax invoice dispatch.",
  },
  {
    title: "Quotation",
    desc: "Send estimates with validity dates.",
    docNo: "Quote #QT-204",
    status: "Valid 15 days",
    statusClass: "chip b",
    items: [
      { label: "Office desks × 6", amount: "₹42,000" },
      { label: "Ergonomic chairs × 6", amount: "₹30,000" },
    ],
    taxLabel: "GST 18%",
    taxAmount: "₹12,960",
    total: "₹84,960",
    note: "Clearly displays validity date, delivery timeline, and converts to an invoice in one click.",
  },
  {
    title: "Credit Note",
    desc: "For returns and corrections.",
    docNo: "Credit Note #CN-042",
    status: "Issued",
    statusClass: "chip",
    items: [
      { label: "Returned cotton shirts × 4", amount: "₹2,400" },
      { label: "Damaged transit adjustment", amount: "₹600" },
    ],
    taxLabel: "GST 12% reversal",
    taxAmount: "₹360",
    total: "₹3,360",
    note: "Links directly to the original invoice number for accurate GST return adjustments.",
  },
  {
    title: "Non-GST Bill",
    desc: "A simple bill without tax.",
    docNo: "Bill #NB-309",
    status: "Paid · Cash",
    statusClass: "chip",
    items: [
      { label: "Fresh produce crate × 8", amount: "₹4,800" },
      { label: "Local delivery charge", amount: "₹350" },
    ],
    taxLabel: null,
    taxAmount: null,
    total: "₹5,150",
    note: "Designed for composition dealers and exempt supplies with zero GST line items.",
  },
];

const GST_GUIDES = [
  {
    chip: "Guide 01",
    title: "What is GST and who needs it?",
    summary: "GST is an indirect tax charged on the supply of goods and services in India. It replaced many earlier taxes in 2017.",
    body: [
      "GST is an indirect tax charged on the supply of goods and services in India. It replaced many earlier taxes in 2017.",
      "Businesses generally need to register once their turnover crosses the threshold set by law, which differs by state and business type.",
      "General information only, not tax advice. Please confirm with your CA.",
    ],
  },
  {
    chip: "Guide 02",
    title: "CGST, SGST and IGST explained",
    summary: "For a sale within one state, GST is split equally into CGST (central) and SGST (state).",
    body: [
      "For a sale within one state, GST is split equally into CGST (central) and SGST (state).",
      "For a sale between states, a single IGST is charged instead.",
      "Zobay Ledgers picks the right one from the place of supply.",
    ],
  },
  {
    chip: "Guide 03",
    title: "How input tax credit works",
    summary: "Input tax credit lets you reduce the GST you owe by the GST you paid on business purchases.",
    body: [
      "Input tax credit lets you reduce the GST you owe by the GST you paid on business purchases.",
      "It generally needs a valid tax invoice, receipt of goods or services, and the supplier reporting the sale.",
      "Always check the current rules or ask your CA.",
    ],
  },
  {
    chip: "Guide 04",
    title: "Creating a GST-compliant invoice",
    summary:
      "A tax invoice typically shows the supplier name, address and GSTIN, an invoice number and date, the buyer details, a description of goods or services with HSN or SAC, quantity, value, tax rate and amount, and the place of supply.",
    body: [
      "A tax invoice typically shows the supplier name, address and GSTIN, an invoice number and date, the buyer details, a description of goods or services with HSN or SAC, quantity, value, tax rate and amount, and the place of supply.",
      "Zobay Ledgers fills these in from your saved details.",
    ],
  },
  {
    chip: "Guide 05",
    title: "E-way bills made simple",
    summary: "An e-way bill is a document for moving goods, generally needed when the consignment value is above the prescribed limit.",
    body: [
      "An e-way bill is a document for moving goods, generally needed when the consignment value is above the prescribed limit.",
      "It carries consignment, vehicle and transporter details.",
      "Check current limits and exceptions with your CA.",
    ],
  },
  {
    chip: "Guide 06",
    title: "Understanding GST returns",
    summary: "Registered businesses file periodic returns. GSTR-1 reports outward supplies, and GSTR-3B is the summary return used to pay tax.",
    body: [
      "Registered businesses file periodic returns. GSTR-1 reports outward supplies, and GSTR-3B is the summary return used to pay tax.",
      "Filing frequency depends on your turnover and the scheme you choose.",
      "Zobay Ledgers helps you track what is ready to file.",
    ],
  },
];

export default function ResourcesHubView({ onNavigate, activeSec }: ResourcesHubViewProps) {
  const [activeTab, setActiveTab] = useState<ResourcesTabId>(() => resolveTab(activeSec));
  const [blogCategory, setBlogCategory] = useState<string>("All");
  const isManualScrollingRef = useRef<boolean>(Boolean(activeSec));

  useEffect(() => {
    const resolved = resolveTab(activeSec);
    setActiveTab(resolved);
    if (activeSec && typeof window !== "undefined") {
      isManualScrollingRef.current = true;
      let timer = 0;
      const rafId = window.requestAnimationFrame(() => {
        const target = document.getElementById(`s-${resolved}`);
        if (target) {
          const offset = window.innerWidth < 1024 ? -136 : -84;
          const top = target.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
        timer = window.setTimeout(() => {
          isManualScrollingRef.current = false;
        }, 1000);
      });
      return () => {
        window.cancelAnimationFrame(rafId);
        if (timer) window.clearTimeout(timer);
      };
    }
  }, [activeSec]);

  useEffect(() => {
    let ticking = false;

    const updateActiveOnScroll = () => {
      if (isManualScrollingRef.current) return;
      const triggerY = Math.round(window.innerHeight * 0.42);
      let current: ResourcesTabId = "blog";
      for (const tab of RESOURCES_TABS) {
        const el = document.getElementById(`s-${tab.id}`);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = tab.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
        current = "help";
      }
      setActiveTab((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveOnScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateActiveOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTabClick = (id: ResourcesTabId, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(id);
    isManualScrollingRef.current = true;
    const target = document.getElementById(`s-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `/Resources/${id}`);
    }
    window.setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 750);
  };

  return (
    <div className="resources-hub-view bg-white text-[#0A2645]">
      <PageInteractiveHero
        pill="Resources"
        title="Latest guides, product updates, and billing templates."
        description={
          <>
            Explore recent articles on GST and cash flow, platform release notes, ready-to-use invoice formats, and answers in the{" "}
            <a
              href="/Resources/help"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("Resources", "help");
              }}
            >
              Help Centre
            </a>
            .
          </>
        }
        primaryBtnText="Get Started Free"
        secondaryBtnText="Help Centre"
        secondaryBtnHref="/Resources/help"
      />

      <div className="features-shell" id="resources">
        <div className="container-x">
          <div className="features-layout pl">
            {/* Left Sticky Navigation (Same as ProductHubView / CompanyHubView) */}
            <aside className="sd">
              <b>Resources</b>
              {RESOURCES_TABS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#s-${item.id}`}
                    className={isActive ? "on" : ""}
                    onClick={(e) => handleTabClick(item.id, e)}
                  >
                    <span className="ico">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </aside>

            {/* Right Main Content */}
            <div className="mn">
              {/* 01 · Blog */}
              <section className="fb lt" id="s-blog" aria-labelledby="h-blog">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="pill"><i></i>01 · BLOG</span>
                      <h2 id="h-blog">Guides for sharper business.</h2>
                    </div>
                    <p>GST, accounting and stock in plain words.</p>
                  </header>

                  <div className="tg" id="blogf" style={{ justifyContent: "flex-start", marginBottom: "24px" }}>
                    <div>
                      {BLOG_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          className={blogCategory === cat ? "on" : ""}
                          data-f={cat}
                          onClick={() => setBlogCategory(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 bl">
                    {BLOG_POSTS.filter((p) => blogCategory === "All" || p.cat === blogCategory).map((post) => (
                      <a key={post.title} href="#" data-modal data-cat={post.cat} className="group w-full min-w-0 block">
                        <div className="w-full overflow-hidden rounded-2xl mb-3 bg-[#E8EEF7]">
                          <img
                            src={post.img}
                            alt={post.alt}
                            className="w-full aspect-[16/10] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="px-2 break-words">
                          <small className="block">{post.meta}</small>
                          <h3>{post.title}</h3>
                          <em className="inline-flex items-center gap-1 whitespace-nowrap">
                            Read More <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                          </em>
                        </div>
                        <div className="art" hidden>
                          {post.body.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </section>

              {/* 02 · Invoice Templates */}
              <section className="fb lt" id="s-templates" aria-labelledby="h-templates">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="pill"><i></i>02 · INVOICE TEMPLATES</span>
                      <h2 id="h-templates">Invoice Templates</h2>
                    </div>
                    <p>Pick a design and start billing. Preview any template before you use it.</p>
                  </header>

                  <div className="g3">
                    {INVOICE_TEMPLATES.map((tpl) => (
                      <div key={tpl.title} className="cd h">
                        <div className="sky" style={{ minHeight: "200px", padding: "20px" }}>
                          <div className="mc">
                            <div className="row" style={{ border: 0, paddingTop: 0 }}>
                              <b>{tpl.docNo}</b>
                              <span className={tpl.statusClass}>{tpl.status}</span>
                            </div>
                            {tpl.items.map((item) => (
                              <div key={item.label} className="row">
                                <span>{item.label}</span>
                                <b>{item.amount}</b>
                              </div>
                            ))}
                            {tpl.taxLabel && (
                              <div className="row">
                                <span>{tpl.taxLabel}</span>
                                <b>{tpl.taxAmount}</b>
                              </div>
                            )}
                            <div className="row">
                              <b>Total</b>
                              <b>{tpl.total}</b>
                            </div>
                          </div>
                        </div>
                        <h3 style={{ marginTop: "14px" }}>{tpl.title}</h3>
                        <p>{tpl.desc}</p>
                        <div style={{ marginTop: "14px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          <a className="btn dk sm" href={appRoute("/register")}>
                            Use Template
                          </a>
                          <a
                            className="btn lt sm"
                            href="#"
                            data-modal
                            data-modal-title={tpl.title}
                            data-modal-tag="Template Preview"
                          >
                            Preview
                            <div className="art" hidden>
                              <p>{tpl.note}</p>
                              <div className="mc">
                                <div className="row" style={{ border: 0, paddingTop: 0 }}>
                                  <b>{tpl.docNo}</b>
                                  <span className={tpl.statusClass}>{tpl.status}</span>
                                </div>
                                {tpl.items.map((item) => (
                                  <div key={item.label} className="row">
                                    <span>{item.label}</span>
                                    <b>{item.amount}</b>
                                  </div>
                                ))}
                                {tpl.taxLabel && (
                                  <div className="row">
                                    <span>{tpl.taxLabel}</span>
                                    <b>{tpl.taxAmount}</b>
                                  </div>
                                )}
                                <div className="row">
                                  <b>Total</b>
                                  <b>{tpl.total}</b>
                                </div>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 03 · GST Guide */}
              <section className="fb lt" id="s-gstguide" aria-labelledby="h-gstguide">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="pill"><i></i>03 · GST GUIDE</span>
                      <h2 id="h-gstguide">GST Guide</h2>
                    </div>
                    <p>Short, clear guides for business owners. General information only, not tax advice.</p>
                  </header>

                  <div className="g3">
                    {GST_GUIDES.map((guide) => (
                      <a key={guide.chip} className="cd h" href="#" data-modal>
                        <span className="chip b">{guide.chip}</span>
                        <h3>{guide.title}</h3>
                        <p>{guide.summary}</p>
                        <div className="art" hidden>
                          {guide.body.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </section>

              {/* 04 · Help Centre (Same layout as Company page Contact section) */}
              <section className="fb lt" id="s-help" aria-labelledby="h-help">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="pill"><i></i>04 · HELP CENTRE</span>
                      <h2 id="h-help">We would love to hear from you.</h2>
                    </div>
                    <p>Questions, feedback, or support—our team replies quickly.</p>
                  </header>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 space-y-4">
                      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-start gap-3.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#0E9F78]">
                          <Mail className="size-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#0A2645]">Email</div>
                          <a href="mailto:support.ledgers@zobay.in" className="text-sm text-[#5c6270] hover:text-[#0A2645]">
                            support.ledgers@zobay.in
                          </a>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-start gap-3.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#0E9F78]">
                          <Phone className="size-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#0A2645]">Phone</div>
                          <p className="text-sm text-[#5c6270]">+919845066216</p>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-start gap-3.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#0E9F78]">
                          <MapPin className="size-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#0A2645]">Office</div>
                          <p className="text-sm text-[#5c6270]">Zobay HQ, Bengaluru, India</p>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-start gap-3.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#0E9F78]">
                          <Clock className="size-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#0A2645]">Working hours</div>
                          <p className="text-sm text-[#5c6270]">Mon – Sat, 9 AM – 6 PM IST</p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <form
                        className="form rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-8"
                        data-k="contact"
                        noValidate
                      >
                        <label>Full name</label>
                        <input required type="text" placeholder="Your name" />
                        <label>Email</label>
                        <input required type="email" placeholder="you@company.com" />
                        <label>Message</label>
                        <textarea required placeholder="How can we help?"></textarea>
                        <button className="btn dk" type="submit">
                          Send Message
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <TerracottaCtaBanner
        heading="Still stuck?"
        subHeading="Our team replies fast."
        description="Get answers on billing, GST or onboarding."
        onNavigate={onNavigate}
      />
    </div>
  );
}
