"use client";

import React, { useEffect, useRef, useState } from "react";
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
  },
  {
    cat: "Accounting",
    meta: "Accounting · 4 min read",
    title: "7 Simple Ways to Take Control of Your Cash Flow",
    img: "/images/people/blog-cashflow.jpg",
    alt: "Accounting",
    ph: "b",
  },
  {
    cat: "Inventory",
    meta: "Inventory · 6 min read",
    title: "How to Stop Running Out of Your Best-Selling Items",
    img: "/images/people/blog-inventory.jpg",
    alt: "Inventory",
    ph: "c",
  },
  {
    cat: "Productivity",
    meta: "Productivity · 3 min read",
    title: "Create a Professional Invoice in Under a Minute",
    img: "/images/people/manufacturing-head.jpg",
    alt: "Customer Story",
    ph: "d",
  },
  {
    cat: "GST",
    meta: "GST · 5 min read",
    title: "E-way Bills Explained in Plain Language",
    img: "/images/people/business-growth.jpg",
    alt: "Customer Story",
    ph: "e",
  },
  {
    cat: "Accounting",
    meta: "Accounting · 4 min read",
    title: "Moving from Paper Registers to Digital Books",
    img: "/images/people/retail-owner.jpg",
    alt: "Customer Story",
    ph: "a",
  },
  {
    cat: "Productivity",
    meta: "Productivity · 4 min read",
    title: "Quotation to Invoice: A Faster Way to Close Sales",
    img: "/images/people/wholesale-trader.jpg",
    alt: "Customer Story",
    ph: "b",
  },
  {
    cat: "Inventory",
    meta: "Inventory · 5 min read",
    title: "Reading Your Stock Report Without Being an Accountant",
    img: "/images/people/blog-inventory.jpg",
    alt: "Inventory",
    ph: "c",
  },
  {
    cat: "GST",
    meta: "GST · 6 min read",
    title: "Input Tax Credit: Common Mistakes and How to Avoid Them",
    img: "/images/people/manufacturing-head.jpg",
    alt: "Customer Story",
    ph: "d",
  },
];

const INVOICE_TEMPLATES = [
  { title: "Classic Tax Invoice", desc: "A clean, traditional layout." },
  { title: "Modern Tax Invoice", desc: "Bold headings and generous spacing." },
  { title: "Proforma Invoice", desc: "For advance billing and approvals." },
  { title: "Quotation", desc: "Send estimates with validity dates." },
  { title: "Credit Note", desc: "For returns and corrections." },
  { title: "Non-GST Bill", desc: "A simple bill without tax." },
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
      const target = document.getElementById(`s-${resolved}`);
      if (target) {
        isManualScrollingRef.current = true;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        const timer = window.setTimeout(() => {
          isManualScrollingRef.current = false;
        }, 750);
        return () => window.clearTimeout(timer);
      }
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
    <div className="resources-hub-view bg-white text-[#101114]">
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

                  <div className="g3 bl">
                    {BLOG_POSTS.filter((p) => blogCategory === "All" || p.cat === blogCategory).map((post) => (
                      <a key={post.title} href="#" data-modal data-cat={post.cat}>
                        <div className={`ph ${post.ph}`}>
                          <img src={post.img} alt={post.alt} />
                        </div>
                        <small>{post.meta}</small>
                        <h3>{post.title}</h3>
                        <em>
                          Read More <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                        </em>
                        <div className="art" hidden>
                          <p>
                            Learn how top businesses manage tax compliance, prevent cash flow crunches, and automate invoicing workflows with Zobay Ledgers.
                          </p>
                          <p>Zobay Ledgers helps small and mid-size businesses keep billing, GST, stock and accounts simple.</p>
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
                        </div>
                        <h3 style={{ marginTop: "14px" }}>{tpl.title}</h3>
                        <p>{tpl.desc}</p>
                        <div style={{ marginTop: "14px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          <a className="btn dk sm" href="/register">
                            Use Template
                          </a>
                          <a className="btn lt sm" href="#" data-modal>
                            Preview
                            <div className="art" hidden>
                              <p>Preview of the {tpl.title} template. Replace with your final design.</p>
                              <div className="mc">
                                <div className="row" style={{ border: 0, paddingTop: 0 }}>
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
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#3b6cf6]">
                          <Mail className="size-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#101114]">Email</div>
                          <a href="mailto:support.ledgers@zobay.in" className="text-sm text-[#5c6270] hover:text-[#101114]">
                            support.ledgers@zobay.in
                          </a>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-start gap-3.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#3b6cf6]">
                          <Phone className="size-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#101114]">Phone</div>
                          <p className="text-sm text-[#5c6270]">+919845066216</p>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-start gap-3.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#3b6cf6]">
                          <MapPin className="size-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#101114]">Office</div>
                          <p className="text-sm text-[#5c6270]">Zobay HQ, Bengaluru, India</p>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-start gap-3.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#3b6cf6]">
                          <Clock className="size-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#101114]">Working hours</div>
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
