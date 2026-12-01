"use client";

import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Clock, ArrowUpRight, CheckCircle2, Eye, Target, Users } from "lucide-react";
import TerracottaCtaBanner from "../TerracottaCtaBanner";
import PageInteractiveHero from "../PageInteractiveHero";

interface CompanyHubViewProps {
  onNavigate: (page: string, sec?: string) => void;
  showToast: (msg: string) => void;
  activeSec: string;
}

const COMPANY_TABS = [
  { id: "about", label: "About Zobay" },
  { id: "vision", label: "Vision" },
  { id: "mission", label: "Mission" },
  { id: "contact", label: "Contact" },
  { id: "partners", label: "Partner Program" },
] as const;

type CompanyTabId = (typeof COMPANY_TABS)[number]["id"];

function resolveTab(sec: string): CompanyTabId {
  return COMPANY_TABS.some((t) => t.id === sec) ? (sec as CompanyTabId) : "about";
}

export default function CompanyHubView({ onNavigate, activeSec }: CompanyHubViewProps) {
  const [activeTab, setActiveTab] = useState<CompanyTabId>(() => resolveTab(activeSec));
  const isManualScrollingRef = React.useRef(false);

  useEffect(() => {
    const resolved = resolveTab(activeSec);
    setActiveTab(resolved);
    if (activeSec && typeof window !== "undefined") {
      const target = document.getElementById(`s-${resolved}`);
      if (target) {
        isManualScrollingRef.current = true;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(() => {
          isManualScrollingRef.current = false;
        }, 700);
      }
    }
  }, [activeSec]);

  useEffect(() => {
    const updateActiveOnScroll = () => {
      if (isManualScrollingRef.current) return;
      const offset = 190;
      let current: CompanyTabId = "about";
      for (const tab of COMPANY_TABS) {
        const el = document.getElementById(`s-${tab.id}`);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = tab.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
        current = "partners";
      }
      setActiveTab(current);
    };

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveOnScroll);
  }, []);

  const handleTabClick = (id: CompanyTabId) => () => {
    setActiveTab(id);
    isManualScrollingRef.current = true;
    const target = document.getElementById(`s-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#/Company/${id}`);
    }
    window.setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 700);
  };

  return (
    <div className="company-hub-view bg-white text-[#101114]">
      <PageInteractiveHero
        pill="Company"
        title="Building practical business software for India."
        description="Zobay is part of Fortune Techcorp — focused on clarity, reliability, and everyday speed."
        primaryBtnText="Get Started Free"
        secondaryBtnText="Contact Us"
        secondaryBtnHref="#/Company/contact"
      />

      {/* Sticky Scroll-Synced Company Tabs */}
      <div className="sticky top-[64px] z-30 border-b border-[#eceef4] bg-white/95 backdrop-blur-md">
        <div
          role="tablist"
          aria-label="Company sections"
          className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 flex flex-wrap items-center gap-2"
        >
          {COMPANY_TABS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={handleTabClick(item.id)}
                style={{
                  backgroundColor: isActive ? "#101114" : "#f8f9fc",
                  color: isActive ? "#ffffff" : "#4b5160",
                  borderColor: isActive ? "#101114" : "#e4e7f0",
                }}
                className="cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors hover:border-[#3b6cf6]/40"
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ================= ABOUT ZOBAY ================= */}
        <section id="s-about" className="scroll-mt-36 py-16 sm:py-20 border-b border-[#eceef4]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#3b6cf6]">
                <Users className="size-3.5" />
                About Zobay
              </span>
              <h2 className="mt-3 text-3xl sm:text-[36px] font-semibold tracking-[-0.03em] leading-[1.15] text-[#101114]">
                Software built around how Indian businesses actually work.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#5c6270]">
                Zobay, part of Fortune Techcorp, builds dependable operational and financial tools for small and mid-size businesses across India.
              </p>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#6b7280]">
                Sample: We focus on removing everyday friction—clear screens, predictable workflows, and responsive local support so owners can focus on their customers.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#eceef4] border-t border-b border-[#eceef4]">
              <div className="py-6 flex gap-5 items-start">
                <span className="text-xs font-semibold tabular-nums text-[#3b6cf6] pt-1">01</span>
                <div>
                  <h3 className="text-base font-semibold text-[#101114]">Focused Engineering</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5c6270]">
                    Sample: Fast, reliable tools engineered to run smoothly on any desk, laptop, or busy shop counter.
                  </p>
                </div>
              </div>
              <div className="py-6 flex gap-5 items-start">
                <span className="text-xs font-semibold tabular-nums text-[#3b6cf6] pt-1">02</span>
                <div>
                  <h3 className="text-base font-semibold text-[#101114]">Backed by Fortune Techcorp</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5c6270]">
                    Sample: Operating as part of Fortune Techcorp gives growing businesses long-term stability, continuous updates, and dedicated support.
                  </p>
                </div>
              </div>
              <div className="py-6 flex gap-5 items-start">
                <span className="text-xs font-semibold tabular-nums text-[#3b6cf6] pt-1">03</span>
                <div>
                  <h3 className="text-base font-semibold text-[#101114]">Customer-Led Roadmap</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5c6270]">
                    Sample: Every release is shaped by direct feedback from business owners, staff, and accounting partners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= VISION (SEPARATE SECTION) ================= */}
        <section id="s-vision" className="scroll-mt-36 py-14 sm:py-16">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0d0e12] text-white border border-[#1e222a] p-8 sm:p-12 lg:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#3b6cf6]/20 blur-3xl"
            />
            <div className="relative max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9ec0ff]">
                <Eye className="size-3.5" />
                Our Vision
              </div>
              <h2 className="mt-6 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.2] text-white">
                &ldquo;A country where every business, from the corner shop to the large factory, runs on clear numbers and has the confidence to grow.&rdquo;
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#a7adb8]">
                Sample: When owners can see cash flow, receivables, and compliance obligations in one place without guesswork, every business can plan ahead and scale sustainably.
              </p>
            </div>

            <div className="relative mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <div className="text-sm font-semibold text-white">Built for every scale</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#8a909d]">
                  Sample: Designed equally for single-counter shops and multi-branch teams.
                </p>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Confidence to grow</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#8a909d]">
                  Sample: Decisions backed by accurate, real-time financial clarity.
                </p>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Accessible everywhere</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#8a909d]">
                  Sample: Simple enough for any team member to learn in minutes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MISSION (SEPARATE SECTION) ================= */}
        <section id="s-mission" className="scroll-mt-36 py-14 sm:py-16 border-b border-[#eceef4]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#dce1ef] bg-[#f7f8fc] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#3b6cf6]">
                <Target className="size-3.5" />
                Our Mission
              </div>
              <h2 className="mt-5 text-2xl sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.2] text-[#101114]">
                To give business owners practical software that saves their time, keeps them compliant and shows them where they stand today.
              </h2>
              <p className="mt-4 text-[14px] leading-[1.65] text-[#5c6270]">
                Sample: Every feature is focused on cutting manual paperwork—turning complex daily operations into simple, repeatable habits.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[#e6e8f0] bg-[#f8f9fc] p-6">
                <CheckCircle2 className="size-5 text-[#3b6cf6]" />
                <h3 className="mt-4 text-sm font-semibold text-[#101114]">Save hours daily</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5c6270]">
                  Sample: Fast billing, automated payment reminders, and clean ledgers.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e6e8f0] bg-[#f8f9fc] p-6">
                <CheckCircle2 className="size-5 text-[#3b6cf6]" />
                <h3 className="mt-4 text-sm font-semibold text-[#101114]">Stay compliant</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5c6270]">
                  Sample: GST returns, e-way bills, and e-invoicing handled cleanly.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e6e8f0] bg-[#f8f9fc] p-6">
                <CheckCircle2 className="size-5 text-[#3b6cf6]" />
                <h3 className="mt-4 text-sm font-semibold text-[#101114]">Know where you stand</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5c6270]">
                  Sample: Clear daily summaries of sales, receivables, and stock.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="s-contact" className="scroll-mt-36 py-16 sm:py-20 border-b border-[#eceef4]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#3b6cf6]">Contact</span>
              <h2 className="mt-3 text-3xl sm:text-[36px] font-semibold tracking-[-0.03em] leading-[1.15] text-[#101114]">
                We would love to hear from you.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#5c6270]">
                Questions, feedback, or support—our team replies quickly.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3.5">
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
                <div className="flex items-start gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#3b6cf6]">
                    <Phone className="size-4" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-[#101114]">Phone</div>
                    <p className="text-sm text-[#5c6270]">+919845066216</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#3b6cf6]">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-[#101114]">Office</div>
                    <p className="text-sm text-[#5c6270]">Zobay HQ, Bengaluru, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#3b6cf6]">
                    <Clock className="size-4" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-[#101114]">Working hours</div>
                    <p className="text-sm text-[#5c6270]">Mon – Sat, 9 AM – 6 PM IST</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                className="form rounded-[24px] border border-[#e6e8f0] bg-[#f8f9fc] p-6 sm:p-8"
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
        </section>

        {/* ================= PARTNER PROGRAM ================= */}
        <section id="s-partners" className="scroll-mt-36 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#3b6cf6]">
                Partner Program
              </span>
              <h2 className="mt-3 text-3xl sm:text-[36px] font-semibold tracking-[-0.03em] leading-[1.15] text-[#101114]">
                Grow with us as a certified partner.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#5c6270]">
                For CAs, consultants, and resellers who help Indian businesses get organised.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-[#e6e8f0] bg-[#f8f9fc] p-5">
                  <div className="text-sm font-semibold text-[#101114]">Earn recurring revenue</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c6270]">
                    Receive commission for every client you bring onto the platform.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e6e8f0] bg-[#f8f9fc] p-5">
                  <div className="text-sm font-semibold text-[#101114]">Unified partner dashboard</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c6270]">
                    Manage client onboarding, renewals, and billing from one place.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e6e8f0] bg-[#f8f9fc] p-5">
                  <div className="text-sm font-semibold text-[#101114]">Training &amp; priority support</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c6270]">
                    Direct access to our onboarding specialists and learning resources.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <form
                className="form rounded-[24px] border border-[#e6e8f0] bg-[#f8f9fc] p-6 sm:p-8"
                data-k="partner"
                noValidate
              >
                <div className="mb-5 flex items-center justify-between border-b border-[#e6e8f0] pb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#101114]">Become a Partner</h3>
                    <p className="text-xs text-[#5c6270]">We reply within two business days.</p>
                  </div>
                  <ArrowUpRight className="size-4 text-[#3b6cf6]" />
                </div>
                <label>Full name</label>
                <input required type="text" placeholder="Your name" />
                <label>Email</label>
                <input required type="email" placeholder="you@firm.com" />
                <label>Firm or company</label>
                <input required type="text" placeholder="Your firm name" />
                <button className="btn dk" type="submit">
                  Apply Now
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>

      <TerracottaCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
