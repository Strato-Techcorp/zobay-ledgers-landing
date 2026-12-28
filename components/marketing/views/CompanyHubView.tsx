"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Mail, Phone, MapPin, Clock, CheckCircle2, Eye, Users } from "lucide-react";
import PageInteractiveHero from "../PageInteractiveHero";

const TerracottaCtaBanner = dynamic(() => import("../TerracottaCtaBanner"));

interface CompanyHubViewProps {
  onNavigate: (page: string, sec?: string) => void;
  showToast: (msg: string) => void;
  activeSec: string;
}

const COMPANY_TABS = [
  { id: "about", label: "About Zobay", icon: Users },
  { id: "vision-mission", label: "Vision & Mission", icon: Eye },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

type CompanyTabId = (typeof COMPANY_TABS)[number]["id"];

function resolveTab(sec: string): CompanyTabId {
  if (sec === "vision" || sec === "mission" || sec === "vision-mission") {
    return "vision-mission";
  }
  return COMPANY_TABS.some((t) => t.id === sec) ? (sec as CompanyTabId) : "about";
}

export default function CompanyHubView({ onNavigate, activeSec }: CompanyHubViewProps) {
  const [activeTab, setActiveTab] = useState<CompanyTabId>(() => resolveTab(activeSec));
  const isManualScrollingRef = React.useRef(false);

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
      let current: CompanyTabId = "about";
      for (const tab of COMPANY_TABS) {
        const el = document.getElementById(`s-${tab.id}`);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = tab.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
        current = "contact";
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

  const handleTabClick = (id: CompanyTabId, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(id);
    isManualScrollingRef.current = true;
    const target = document.getElementById(`s-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", id === "about" ? "/About" : `/About/${id}`);
    }
    window.setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 700);
  };

  return (
    <div className="company-hub-view bg-white text-[#0F2B5E]">
      <PageInteractiveHero
        pill="About"
        title="Building practical business software for India."
        description="Zobay is part of Fortune Techcorp — focused on clarity, reliability, and everyday speed."
        primaryBtnText="Get Started Free"
        secondaryBtnText="Contact Us"
        secondaryBtnHref="/About/contact"
      />

      <div className="features-shell" id="company">
        <div className="container-x">
          <div className="features-layout pl">
            {/* Left Sticky Navigation (Same as ProductHubView / SolutionsHubView) */}
            <aside className="sd">
              <b>About</b>
              {COMPANY_TABS.map((item) => {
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

            {/* Right Main Content (All Light Sections - No Blue Background) */}
            <div className="mn">
              {/* 01 · About Zobay */}
              <section className="fb sec-mist" id="s-about" aria-labelledby="h-about">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">01 · ABOUT ZOBAY</span>
                      <h2 id="h-about">Software built for how Indian businesses work.</h2>
                    </div>
                    <p>
                      Zobay, part of Fortune Techcorp, builds dependable operational and financial tools for small and mid-size businesses across India.
                    </p>
                  </header>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6">
                      <span className="text-xs font-semibold tabular-nums text-[#1A8A9E]">01</span>
                      <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.02em] text-[#0F2B5E]">
                        Focused Engineering
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#5B6B85]">
                        Fast, reliable tools engineered to run smoothly on any desk, laptop, or busy shop counter.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6">
                      <span className="text-xs font-semibold tabular-nums text-[#1A8A9E]">02</span>
                      <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.02em] text-[#0F2B5E]">
                        Backed by Fortune Techcorp
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#5B6B85]">
                        Operating as part of Fortune Techcorp gives growing businesses long-term stability, continuous updates, and dedicated support.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6">
                      <span className="text-xs font-semibold tabular-nums text-[#1A8A9E]">03</span>
                      <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.02em] text-[#0F2B5E]">
                        Customer-Led Roadmap
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#5B6B85]">
                        Every release is shaped by direct feedback from business owners, staff, and accounting partners.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 02 · Vision & Mission (Combined Section) */}
              <section className="fb sec-teal" id="s-vision-mission" aria-labelledby="h-vision-mission">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">02 · VISION &amp; MISSION</span>
                      <h2 id="h-vision-mission">Clarity today, confidence to grow tomorrow.</h2>
                    </div>
                    <p>
                      Everything we build is guided by a clear long-term vision and a practical daily mission for Indian business owners.
                    </p>
                  </header>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Vision */}
                    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-7 flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1A8A9E]">
                          Our Vision
                        </div>
                        <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] leading-[1.35] text-[#0F2B5E]">
                          &ldquo;A country where every business, from the corner shop to the large factory, runs on clear numbers and has the confidence to grow.&rdquo;
                        </h3>
                        <p className="mt-3 text-[13.5px] leading-relaxed text-[#5B6B85]">
                          When owners can see cash flow, receivables, and compliance obligations in one place without guesswork, every business can plan ahead and scale sustainably.
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[#f1f5f9] grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <div className="text-xs font-semibold text-[#0F2B5E]">Built for every scale</div>
                          <p className="mt-1 text-xs leading-relaxed text-[#5B6B85]">
                            Single-counter shops to multi-branch teams.
                          </p>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[#0F2B5E]">Confidence to grow</div>
                          <p className="mt-1 text-xs leading-relaxed text-[#5B6B85]">
                            Decisions backed by real-time clarity.
                          </p>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[#0F2B5E]">Accessible everywhere</div>
                          <p className="mt-1 text-xs leading-relaxed text-[#5B6B85]">
                            Simple for any team member to learn fast.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Mission */}
                    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-7 flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1A8A9E]">
                          Our Mission
                        </div>
                        <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] leading-[1.35] text-[#0F2B5E]">
                          To give business owners practical software that saves their time, keeps them compliant and shows them where they stand today.
                        </h3>
                        <p className="mt-3 text-[13.5px] leading-relaxed text-[#5B6B85]">
                          Every feature is focused on cutting manual paperwork—turning complex daily operations into simple, repeatable habits.
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[#f1f5f9] grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F2B5E]">
                            <CheckCircle2 className="size-3.5 text-[#1A8A9E] shrink-0" />
                            Save hours daily
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#5B6B85]">
                            Fast billing and automated reminders.
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F2B5E]">
                            <CheckCircle2 className="size-3.5 text-[#1A8A9E] shrink-0" />
                            Stay compliant
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#5B6B85]">
                            GST returns, e-way bills, and e-invoicing.
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F2B5E]">
                            <CheckCircle2 className="size-3.5 text-[#1A8A9E] shrink-0" />
                            Know where you stand
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#5B6B85]">
                            Clear daily sales, dues, and stock summaries.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* 03 · Contact */}
              <section className="fb sec-mist" id="s-contact" aria-labelledby="h-contact">
                <div className="fin">
                  <header className="fhd">
                    <div>
                      <span className="eyebrow">03 · CONTACT</span>
                      <h2 id="h-contact">We would love to hear from you.</h2>
                    </div>
                    <p>Questions, feedback, or support—our team replies quickly.</p>
                  </header>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                    <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                      <div className="flex-1 rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-center gap-3.5">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#1A8A9E]">
                          <Mail className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#0F2B5E] mb-0.5">Email</div>
                          <a href="mailto:support.ledgers@zobay.in" className="text-sm text-[#5c6270] hover:text-[#0F2B5E] break-all">
                            support.ledgers@zobay.in
                          </a>
                        </div>
                      </div>

                      <div className="flex-1 rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-center gap-3.5">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#1A8A9E]">
                          <Phone className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#0F2B5E] mb-0.5">Phone</div>
                          <p className="text-sm text-[#5c6270] m-0">+919845066216</p>
                        </div>
                      </div>

                      <div className="flex-1 rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-center gap-3.5">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#1A8A9E]">
                          <MapPin className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#0F2B5E] mb-0.5">Office</div>
                          <p className="text-sm text-[#5c6270] m-0">Zobay HQ, Bengaluru, India</p>
                        </div>
                      </div>

                      <div className="flex-1 rounded-2xl border border-[#e5e7eb] bg-white p-5 flex items-center gap-3.5">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f4f6fb] text-[#1A8A9E]">
                          <Clock className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#0F2B5E] mb-0.5">Working hours</div>
                          <p className="text-sm text-[#5c6270] m-0">Mon – Sat, 9 AM – 6 PM IST</p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7 flex">
                      <form
                        className="form w-full h-full flex flex-col rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-8"
                        style={{ backgroundColor: "#ffffff" }}
                        data-k="contact"
                        noValidate
                      >
                        <label>Full name</label>
                        <input required type="text" placeholder="Your name" />
                        <label>Email</label>
                        <input required type="email" placeholder="you@company.com" />
                        <label>Message</label>
                        <textarea required className="flex-1 min-h-[120px]" placeholder="How can we help?"></textarea>
                        <button className="btn dk self-start" type="submit">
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

      <TerracottaCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
