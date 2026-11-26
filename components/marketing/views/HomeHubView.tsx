"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AnimatedPricingCards from "../AnimatedPricingCards";
import FeaturesSteps from "../FeaturesSteps";
import TerracottaCtaBanner from "../TerracottaCtaBanner";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";
import { appRoute } from "@/lib/appUrl";

// Marquee keyframes for company logos
const marqueeKeyframes = `
  @keyframes logos-marquee-scroll {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }

  .logos-marquee-wrapper {
    width: 100%;
    overflow: hidden;
    position: relative;
    padding: 8px 0;
    mask-image: linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%);
    -webkit-mask-image: linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%);
  }

  .logos-marquee-track {
    display: flex;
    align-items: center;
    width: max-content;
    gap: 64px;
    will-change: transform;
    transform: translate3d(0, 0, 0);
    animation: logos-marquee-scroll 24s linear infinite;
  }

  .logos-marquee-wrapper:hover .logos-marquee-track {
    animation-play-state: paused;
  }

  .logos-marquee-item {
    flex-shrink: 0;
    color: #9a9da6;
    font-weight: 600;
    font-size: 17px;
    letter-spacing: -0.02em;
    white-space: nowrap;
    transition: color 0.2s ease;
  }

  .logos-marquee-item:hover {
    color: #4b5563;
  }

  /* Testimonials Moving Carousel */
  @keyframes testimonial-marquee-scroll {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }

  .testimonial-marquee-wrapper {
    width: 100%;
    overflow: hidden;
    position: relative;
    padding: 16px 0 28px;
    mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
    -webkit-mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
  }

  .testimonial-marquee-track {
    display: flex;
    align-items: stretch;
    width: max-content;
    gap: 24px;
    will-change: transform;
    transform: translate3d(0, 0, 0);
    animation: testimonial-marquee-scroll 55s linear infinite;
  }

  .testimonial-marquee-wrapper:hover .testimonial-marquee-track {
    animation-play-state: paused;
  }

  .testimonial-card {
    width: 350px;
    min-width: 350px;
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 18px;
    padding: 22px 24px;
    box-shadow: 0 4px 18px -4px rgba(0, 0, 0, 0.04);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  }

  .testimonial-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 26px -4px rgba(0, 0, 0, 0.08);
    border-color: rgba(59, 108, 246, 0.28);
  }

  /* Mobile Phone Signup Form Fix (eliminating box-inside-box) */
  .pf {
    display: flex !important;
    align-items: center !important;
    background: #ffffff !important;
    border-radius: 9999px !important;
    padding: 6px 6px 6px 20px !important;
    max-width: 440px !important;
    margin: 24px 0 10px !important;
    box-shadow: 0 4px 16px -2px rgba(16, 17, 20, 0.08) !important;
    border: 1px solid #e2e8f0 !important;
    transition: border-color 0.2s ease, box-shadow 0.2s ease !important;
  }

  .pf:focus-within {
    border-color: #3b82f6 !important;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15), 0 4px 16px -2px rgba(16, 17, 20, 0.08) !important;
  }

  #mobile-signup-input,
  .pf input {
    border: none !important;
    outline: none !important;
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    border-radius: 0 !important;
    padding: 8px 12px 8px 0 !important;
    margin: 0 !important;
    font-size: 14px !important;
    color: #101114 !important;
    flex: 1 !important;
    min-width: 0 !important;
    height: auto !important;
  }

  #mobile-signup-input:focus,
  .pf input:focus {
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
  }

  .pf .btn {
    border-radius: 9999px !important;
    padding: 12px 24px !important;
    font-size: 13px !important;
    font-weight: 600 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    background: #101114 !important;
    color: #ffffff !important;
    border: none !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
  }

  .pf .btn:hover {
    background: #23252d !important;
    transform: translateY(-1px) !important;
  }

  @media (max-width: 480px) {
    .pf {
      padding: 4px 4px 4px 14px !important;
      margin: 18px 0 8px !important;
    }
    .pf .btn {
      padding: 10px 16px !important;
      font-size: 12px !important;
    }
  }

  /* 3 Security Cards Side-by-Side */
  .security-cards-row {
    display: grid;
    grid-template-columns: 1fr 1fr 1.35fr;
    gap: 16px;
    margin-top: 16px;
    align-items: stretch;
  }

  .security-card-box {
    background: #f5f5f7;
    border-radius: 20px;
    padding: 32px 28px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 330px;
    box-sizing: border-box;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .security-card-box:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 24px -4px rgba(0, 0, 0, 0.06);
  }

  .security-card-icon {
    margin-bottom: 24px;
  }

  .security-card-text h3,
  .security-card-wide-box h3 {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: #101114;
    margin: 0 0 10px;
    line-height: 1.25;
  }

  .security-card-text p {
    font-size: 13px;
    line-height: 1.55;
    color: #6b7280;
    margin: 0;
  }

  @media (max-width: 900px) {
    .security-cards-row {
      grid-template-columns: 1fr !important;
    }
  }

  @media (max-width: 480px) {
    .security-card-box,
    .security-card-wide-box {
      padding: 24px 18px !important;
      min-height: auto !important;
    }
  }
`;

interface HomeViewProps {
  onNavigate: (page: string, sec?: string) => void;
  onOpenModal: (tag: string, title: string, content: React.ReactNode) => void;
  showToast: (msg: string) => void;
}

export default function HomeView({ onNavigate, onOpenModal, showToast }: HomeViewProps) {
  const router = useRouter();
  const [solIndex, setSolIndex] = useState(0);
  const [phone, setPhone] = useState("");
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [demoTick, setDemoTick] = useState(0);
  const [pricingPeriod, setPricingPeriod] = useState<"m" | "y">("m");
  const [heroEntered, setHeroEntered] = useState(false);

  useEffect(() => {
    if (phone || phoneFocused) return;
    const id = setInterval(() => {
      setDemoTick((prev) => (prev + 1) % 44);
    }, 110);
    return () => clearInterval(id);
  }, [phone, phoneFocused]);

  const demoPhoneFull = "+91 98765 43210";
  const showDemoOverlay = !phone && !phoneFocused;
  const demoCharCount = demoTick < 4 ? 0 : Math.min(demoPhoneFull.length, demoTick - 3);
  const demoTyped = demoPhoneFull.slice(0, demoCharCount);
  const showArrow = showDemoOverlay && demoTick >= 20 && demoTick <= 36;
  const arrowClicking = showDemoOverlay && demoTick >= 27 && demoTick <= 32;

  useEffect(() => {
    const t = setTimeout(() => {
      setHeroEntered(true);
    }, 120);
    return () => clearTimeout(t);
  }, []);

  const replayHeroAnimation = () => {
    setHeroEntered(false);
    setTimeout(() => {
      setHeroEntered(true);
    }, 60);
  };

  const solutions = [
    { c: "a", n: "5K+", cap: "retailers billing at checkout counters every day" },
    { c: "b", n: "2K+", cap: "distributors tracking dues and statements with ease" },
    { c: "d", n: "1K+", cap: "factories managing raw stock and unit costs" },
    { c: "c", n: "10K+", cap: "professionals creating tax invoices in minutes" },
    { c: "e", n: "50K+", cap: "owners reviewing sales and margins every day" },
  ];

  const homeTestimonials = [
    {
      name: "Rakesh Sharma",
      handle: "@sharmatraders",
      designation: "Owner, Sharma Traders",
      quote: "Zobay Ledgers made my GST billing painless. What took hours now takes minutes. The automated invoice sync is a lifesaver.",
      src: "/images/people/rakesh-sharma.jpg",
    },
    {
      name: "Meera Iyer",
      handle: "@iyertextiles",
      designation: "Director, Iyer Textiles",
      quote: "I finally know my stock and my dues without opening a single register. Outstanding clarity for wholesale inventory.",
      src: "/images/people/meera-iyer.jpg",
    },
    {
      name: "Arjun Patel",
      handle: "@pateltax",
      designation: "Chartered Accountant",
      quote: "My clients share access and I get clean books every month. A huge time-saver during quarterly GST return filing.",
      src: "/images/people/arjun-patel.jpg",
    },
    {
      name: "Kunal Kapoor",
      handle: "@kapoorsons",
      designation: "Partner, Kapoor & Sons",
      quote: "Hundreds of parties and one clean screen to see all outstanding balances. Completely transformed our collection process.",
      src: "/images/people/wholesale-trader.jpg",
    },
    {
      name: "Suresh Verma",
      handle: "@vermagroup",
      designation: "Founder, Verma Retail",
      quote: "Counter billing is lightning fast and customers receive branded tax invoices instantly on WhatsApp.",
      src: "/images/people/retail-owner.jpg",
    },
    {
      name: "Pooja Deshmukh",
      handle: "@deshmukhagritech",
      designation: "Managing Director, Deshmukh Agro",
      quote: "From e-way bills to purchase reconciliations, Zobay Ledgers keeps our multi-warehouse operations seamlessly compliant.",
      src: "/images/people/business-growth.jpg",
    },
  ];

  const [activeSolIndex, setActiveSolIndex] = useState(0);

  const SOLUTIONS = [
    {
      num: "01",
      title: "Retail",
      desc: "Fast counter billing, live stock and daily sales.",
      href: "#/Solutions/retail",
      sec: "retail",
      c: "a",
      n: "5K+",
      cap: "retailers billing at checkout counters every day",
      img: "/images/people/retail-owner.jpg",
    },
    {
      num: "02",
      title: "Wholesale & Distribution",
      desc: "Party ledgers, bulk quotations and purchase control.",
      href: "#/Solutions/wholesale",
      sec: "wholesale",
      c: "b",
      n: "2K+",
      cap: "distributors tracking dues and statements with ease",
      img: "/images/people/wholesale-trader.jpg",
    },
    {
      num: "03",
      title: "Manufacturing",
      desc: "Raw material, finished stock and supplier orders in sync.",
      href: "#/Solutions/manufacturing",
      sec: "manufacturing",
      c: "d",
      n: "1K+",
      cap: "factories managing raw stock and unit costs",
      img: "/images/people/manufacturing-head.jpg",
    },
    {
      num: "04",
      title: "Services & Freelancers",
      desc: "Professional invoices and clear dues tracking.",
      href: "#/Solutions/services",
      sec: "services",
      c: "c",
      n: "10K+",
      cap: "professionals creating tax invoices in minutes",
      img: "/images/people/services-consultant.jpg",
    },
    {
      num: "05",
      title: "Business Owners",
      desc: "One clear view of sales, tax and profit.",
      href: "#/Solutions/businessowners",
      sec: "businessowners",
      c: "e",
      n: "50K+",
      cap: "owners reviewing sales and margins every day",
      img: "/images/people/business-growth.jpg",
    },
  ];

  // Automatically cycle solutions every 4 seconds, resetting interval upon click
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSolIndex((prev) => (prev + 1) % SOLUTIONS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeSolIndex, SOLUTIONS.length]);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = phone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(clean.slice(-10))) {
      showToast("Enter a valid 10-digit mobile number");
      return;
    }
    window.location.href = appRoute(`/register?phone=${clean.slice(-10)}`);
  };

  return (
    <div className={`home-view ${heroEntered ? "is-entered" : "is-entering"}`}>
      <style dangerouslySetInnerHTML={{ __html: marqueeKeyframes }} />
      <div
        className="relative w-full overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0b1120 0%, #132043 48%, #1e3a8a 100%)",
          paddingBottom: "56px",
        }}
      >
        {/* Subtle geometric grid & radial glow accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 75% 70% at 50% 35%, black 35%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 35%, black 35%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full opacity-35 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.55) 0%, rgba(99,102,241,0.2) 55%, transparent 75%)",
          }}
        />

        <section className="hero w home-hero relative z-10" style={{ background: "transparent", paddingBottom: "40px" }}>
          <span
            className="pill hero-animate-badge"
            onClick={replayHeroAnimation}
            style={{
              cursor: "pointer",
              background: "rgba(255,255,255,0.1)",
              borderColor: "rgba(255,255,255,0.22)",
              color: "#ffffff",
            }}
            title="Click to replay entrance animation"
          >
            <i style={{ background: "#34d399" }}></i>Secure · Fast · No Hidden Fees
          </span>
          <h1 className="hero-animate-title" style={{ color: "#ffffff" }}>
            The Modern Way to Bill, Track &amp; Grow Your Business.
          </h1>
          <p className="hero-animate-desc" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
            Take control of your sales, purchases, stock and accounts with one simple, GST-ready platform made for Indian businesses.
          </p>
          <div className="cta hero-animate-cta">
            <a
              className="btn"
              href="/register"
              style={{
                background: "#ffffff",
                color: "#0f172a",
                borderColor: "#ffffff",
                boxShadow: "0 10px 28px rgba(0, 0, 0, 0.22)",
              }}
            >
              Get Started Free
            </a>
            <a
              className="btn"
              href="#how"
              data-scroll="how"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                color: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.26)",
                backdropFilter: "blur(8px)",
              }}
            >
              See How It Works
            </a>
          </div>
        </section>
      </div>

      <div className="w relative z-10" style={{ marginTop: "36px" }}>
        <div className="hv hero-animate-cards">
          <div
            className="ph a group transition-all duration-300 hover:-translate-y-1"
            style={{
              border: "1px solid #e6e6ec",
              boxShadow: "0 18px 44px rgba(16, 17, 20, 0.08)",
            }}
          >
            <img src="/images/hero/indian-man-holding-phone.png" alt="Zobay Ledgers Business Owner" />
            <div className="img-overlay" />
            <div
              className="mc ov"
              style={{
                border: "1px solid rgba(255,255,255,0.85)",
                boxShadow: "0 16px 36px rgba(16, 17, 20, 0.14)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div className="row" style={{ border: 0, padding: "0 0 8px" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "10px", fontWeight: 600, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
                  Live Collections
                </span>
                <span style={{ fontSize: "10px", fontWeight: 600, color: "#15803d" }}>Today</span>
              </div>
              <div className="row" style={{ paddingTop: "8px" }}>
                <b>Sharma Traders</b>
                <span className="chip">+₹24,500</span>
              </div>
              <div className="row">
                <span>Kapoor &amp; Sons</span>
                <span className="chip">+₹8,250</span>
              </div>
            </div>
          </div>

          <div
            className="sky transition-all duration-300 hover:-translate-y-1"
            style={{
              backgroundImage: 'url("/images/hero/hero-ledger-bg.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center",
              border: "1px solid #e6e6ec",
              boxShadow: "0 18px 44px rgba(16, 17, 20, 0.08)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(145deg, rgba(244, 240, 234, 0.28) 0%, rgba(218, 226, 216, 0.32) 100%)",
                pointerEvents: "none",
              }}
            />
            <div
              className="mc"
              style={{
                position: "relative",
                zIndex: 1,
                border: "1px solid #e6e6ec",
                boxShadow: "0 20px 46px rgba(0, 0, 0, 0.25)",
                maxWidth: "340px",
                padding: "18px",
              }}
            >
              <div className="row" style={{ border: 0, padding: 0 }}>
                <b style={{ fontSize: "12px" }}>Zobay Ledger</b>
                <span className="chip">+18.4%</span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", margin: "6px 0 12px" }}>
                <span className="big" style={{ margin: 0 }}>₹2,48,500</span>
                <span style={{ fontSize: "10px", color: "#6b7280" }}>This month</span>
              </div>
              <div className="tiles" style={{ marginBottom: "12px" }}>
                <span>Invoice</span>
                <span>Quote</span>
                <span>Purchase</span>
                <span>Reports</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#6b7280", marginBottom: "5px" }}>
                <span>Monthly target</span>
                <b style={{ color: "#101114" }}>78%</b>
              </div>
              <div className="prog"><i style={{ width: "78%" }}></i></div>
            </div>
          </div>
        </div>

        <div className="trust">Trusted by <b>fast growing businesses</b> across India</div>
        <div className="logos-marquee-wrapper" aria-label="Trusted company logos">
          <div className="logos-marquee-track">
            {/* Set 1 */}
            <span className="logos-marquee-item">Sharma Traders</span>
            <span className="logos-marquee-item">Kapoor &amp; Sons</span>
            <span className="logos-marquee-item">Patel Hardware</span>
            <span className="logos-marquee-item">Iyer Textiles</span>
            <span className="logos-marquee-item">Singh Agro</span>

            {/* Set 2 (for seamless continuous infinite scroll) */}
            <span className="logos-marquee-item">Sharma Traders</span>
            <span className="logos-marquee-item">Kapoor &amp; Sons</span>
            <span className="logos-marquee-item">Patel Hardware</span>
            <span className="logos-marquee-item">Iyer Textiles</span>
            <span className="logos-marquee-item">Singh Agro</span>
          </div>
        </div>
      </div><section className="sec w" id="features"><div className="ch"><span className="pill"><i></i>Product Features</span><h2>Everything You Need to Run Your Business</h2><p>Bill, buy, track stock and understand your numbers, all in one place.</p></div><div className="g3"><div className="cd" style={{"padding":"22px 22px 26px"}}><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#3b6cf6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg></span><h3>GST Invoicing</h3><p>Create tax-ready invoices with the right GST on every item.</p><div className="mc"><div className="row" style={{"border":"0","paddingTop":"0"}}><b>Invoice #INV-1042</b><span className="chip">Paid</span></div><div className="row"><span>Cotton shirts × 20</span><b>₹12,000</b></div><div className="row"><span>Denim × 10</span><b>₹9,500</b></div><div className="row"><span>GST 12%</span><b>₹2,580</b></div><div className="row"><b>Total</b><b>₹24,080</b></div></div></div><div className="ph b"><img src="/images/people/stat-business.jpg" alt="50K+ Businesses" /><div className="img-overlay" /><div className="stat">50K+<small>Businesses billing every day</small></div></div><div className="cd"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#3b6cf6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg></span><h3>Instant Receipts</h3><p>Record payments and share receipts in a few taps.</p><div className="mc" style={{"textAlign":"center"}}><span className="chip">Payment recorded</span><span className="big">₹24,500</span><a className="btn dk sm" href="#/Product/invoicing">Download receipt</a></div></div></div><div style={{"height":"14px"}}></div><div className="g2"><div className="cd"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#3b6cf6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/></svg></span><h3>Smart Inventory</h3><p>Track stock as you sell and buy, with low-stock alerts.</p><div className="mc"><b>Stock levels</b><div className="row"><span>Cotton shirts</span><b>148</b></div><div className="row"><span>Denim jeans</span><b>62</b></div><div className="row"><span>Canvas shoes</span><span className="chip r">Low · 12</span></div></div></div><div className="cd"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#3b6cf6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M3 4h3l2 11h10l2-8H7"/><circle cx="10" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg></span><h3>Purchases &amp; Bills</h3><p>RFQs, purchase orders and vendor bills in one flow.</p><div className="mc"><b>Purchase orders</b><div className="row"><span>PO-218 · Patel Hardware</span><span className="chip b">Sent</span></div><div className="row"><span>PO-219 · Iyer Textiles</span><span className="chip">Received</span></div><div className="row"><span>PO-220 · Singh Agro</span><span className="chip r">Overdue</span></div></div></div></div><div className="g2" style={{"margin":"14px 0"}}><div className="cd h"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#3b6cf6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg></span><h3>E-way Bills</h3><p>Prepare transport documents straight from the invoice.</p><div className="mc"><div className="row" style={{"border":"0","paddingTop":"0"}}><b>E-way bill</b><span className="chip">Generated</span></div><div className="row"><span>Consignment value</span><b>₹84,500</b></div><div className="row"><span>Vehicle</span><b>MH 12 AB 1234</b></div><div className="row"><span>Valid till</span><b>25 Nov</b></div></div></div><div className="cd h"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#3b6cf6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg></span><h3>E-Invoice</h3><p>Generate the IRN and QR code and keep them with each invoice.</p><div className="mc"><div className="row" style={{"border":"0","paddingTop":"0"}}><b>E-invoice INV-1042</b><span className="chip">IRN generated</span></div><div style={{"display":"flex","gap":"12px","alignItems":"center","marginTop":"8px"}}><svg viewBox="0 0 21 21" width="64" height="64" style={{"flex":"none","background":"#fff","border":"1px solid #e6e6ec","borderRadius":"8px","padding":"5px"}}><g fill="#101114"><rect x="0" y="7" width="1" height="1"/><rect x="0" y="10" width="1" height="1"/><rect x="0" y="12" width="1" height="1"/><rect x="1" y="7" width="1" height="1"/><rect x="1" y="11" width="1" height="1"/><rect x="1" y="12" width="1" height="1"/><rect x="3" y="9" width="1" height="1"/><rect x="3" y="10" width="1" height="1"/><rect x="4" y="9" width="1" height="1"/><rect x="4" y="11" width="1" height="1"/><rect x="5" y="7" width="1" height="1"/><rect x="5" y="10" width="1" height="1"/><rect x="5" y="12" width="1" height="1"/><rect x="6" y="7" width="1" height="1"/><rect x="6" y="11" width="1" height="1"/><rect x="6" y="12" width="1" height="1"/><rect x="8" y="0" width="1" height="1"/><rect x="8" y="4" width="1" height="1"/><rect x="8" y="5" width="1" height="1"/><rect x="8" y="9" width="1" height="1"/><rect x="8" y="10" width="1" height="1"/><rect x="8" y="14" width="1" height="1"/><rect x="8" y="15" width="1" height="1"/><rect x="8" y="19" width="1" height="1"/><rect x="8" y="20" width="1" height="1"/><rect x="9" y="1" width="1" height="1"/><rect x="9" y="4" width="1" height="1"/><rect x="9" y="6" width="1" height="1"/><rect x="9" y="9" width="1" height="1"/><rect x="9" y="11" width="1" height="1"/><rect x="9" y="14" width="1" height="1"/><rect x="9" y="16" width="1" height="1"/><rect x="9" y="19" width="1" height="1"/><rect x="10" y="0" width="1" height="1"/><rect x="10" y="2" width="1" height="1"/><rect x="10" y="5" width="1" height="1"/><rect x="10" y="7" width="1" height="1"/><rect x="10" y="10" width="1" height="1"/><rect x="10" y="12" width="1" height="1"/><rect x="10" y="15" width="1" height="1"/><rect x="10" y="17" width="1" height="1"/><rect x="10" y="20" width="1" height="1"/><rect x="11" y="1" width="1" height="1"/><rect x="11" y="2" width="1" height="1"/><rect x="11" y="6" width="1" height="1"/><rect x="11" y="7" width="1" height="1"/><rect x="11" y="11" width="1" height="1"/><rect x="11" y="12" width="1" height="1"/><rect x="11" y="16" width="1" height="1"/><rect x="11" y="17" width="1" height="1"/><rect x="13" y="0" width="1" height="1"/><rect x="13" y="4" width="1" height="1"/><rect x="13" y="5" width="1" height="1"/><rect x="13" y="9" width="1" height="1"/><rect x="13" y="10" width="1" height="1"/><rect x="13" y="14" width="1" height="1"/><rect x="13" y="15" width="1" height="1"/><rect x="13" y="19" width="1" height="1"/><rect x="13" y="20" width="1" height="1"/><rect x="14" y="9" width="1" height="1"/><rect x="14" y="11" width="1" height="1"/><rect x="14" y="14" width="1" height="1"/><rect x="14" y="16" width="1" height="1"/><rect x="14" y="19" width="1" height="1"/><rect x="15" y="7" width="1" height="1"/><rect x="15" y="10" width="1" height="1"/><rect x="15" y="12" width="1" height="1"/><rect x="15" y="15" width="1" height="1"/><rect x="15" y="17" width="1" height="1"/><rect x="15" y="20" width="1" height="1"/><rect x="16" y="7" width="1" height="1"/><rect x="16" y="11" width="1" height="1"/><rect x="16" y="12" width="1" height="1"/><rect x="16" y="16" width="1" height="1"/><rect x="16" y="17" width="1" height="1"/><rect x="18" y="9" width="1" height="1"/><rect x="18" y="10" width="1" height="1"/><rect x="18" y="14" width="1" height="1"/><rect x="18" y="15" width="1" height="1"/><rect x="18" y="19" width="1" height="1"/><rect x="18" y="20" width="1" height="1"/><rect x="19" y="9" width="1" height="1"/><rect x="19" y="11" width="1" height="1"/><rect x="19" y="14" width="1" height="1"/><rect x="19" y="16" width="1" height="1"/><rect x="19" y="19" width="1" height="1"/><rect x="20" y="7" width="1" height="1"/><rect x="20" y="10" width="1" height="1"/><rect x="20" y="12" width="1" height="1"/><rect x="20" y="15" width="1" height="1"/><rect x="20" y="17" width="1" height="1"/><rect x="20" y="20" width="1" height="1"/><path d="M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2z" fillRule="evenodd"/></g></svg><div style={{"minWidth":"0"}}><span>IRN</span><br /><b style={{"fontSize":"10px","wordBreak":"break-all"}}>9f3a6c1e…b7d204c1</b><br /><span>Ack no. 112410087431</span></div></div></div></div></div><div className="cd wide"><div><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#3b6cf6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8"/></svg></span><h3>Real-Time Business Reports</h3><p>Understand profit, tax and balances without being an accountant.</p><ul style={{"margin":"14px 0 18px"}}><li>Profit &amp; Loss and Balance Sheet</li><li>GST payable and input credit</li><li>Party balances and stock value</li></ul><a className="btn dk" href="#/Product">See all features</a></div><div className="mc">Profit this month<span className="big">₹1,82,400</span><div className="bars"><i style={{"height":"35%"}}></i><i style={{"height":"50%"}}></i><i style={{"height":"42%"}}></i><i className="on" style={{"height":"80%"}}></i><i style={{"height":"58%"}}></i><i style={{"height":"70%"}}></i></div></div></div></section><section className="sec w">
        <div className="ch">
          <span className="pill"><i></i>Our Solutions</span>
          <h2>Business Solutions for Every Need</h2>
          <p>Whether you run a shop, a factory or a practice, Zobay Ledgers adapts to how you work.</p>
        </div>
        <div className="ls" id="sol">
          <div>
            {SOLUTIONS.map((item, idx) => (
              <div
                key={item.num}
                className={`lr ${activeSolIndex === idx ? "on" : ""}`}
                data-c={item.c}
                data-img={item.img}
                data-n={item.n}
                data-cap={item.cap}
                onClick={() => setActiveSolIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveSolIndex(idx);
                  }
                }}
              >
                <span>{item.num}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
                <a
                  href={item.href}
                  className="lr-arrow"
                  title={`View ${item.title} solution`}
                  aria-label={`View ${item.title} solution`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate("Solutions", item.sec);
                  }}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
          <div
            className={`ph ${SOLUTIONS[activeSolIndex]?.c || "a"}`}
            id="solph"
            style={{ minHeight: "340px", transition: "all 0.3s ease" }}
          >
            <img
              id="solimg"
              key={SOLUTIONS[activeSolIndex]?.img}
              src={SOLUTIONS[activeSolIndex]?.img || "/images/people/retail-owner.jpg"}
              alt={SOLUTIONS[activeSolIndex]?.title || "Business Solutions"}
              style={{ transition: "opacity 0.25s ease" }}
            />
            <div className="img-overlay" />
            <div className="stat">
              <span id="sn">{SOLUTIONS[activeSolIndex]?.n || "5K+"}</span>
              <small id="sc">{SOLUTIONS[activeSolIndex]?.cap || "retailers bill at the counter every day"}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="sec w">
        <div className="ch">
          <span className="pill"><i></i>Built on Trust</span>
          <h2>Your Business Data Deserves Careful Handling</h2>
          <p>Security, backups and access control are part of every plan.</p>
        </div>
        <div className="g4">
          <div className="cd h">
            <div className="price" style={{ margin: "0 0 6px", fontSize: "30px" }}>99.9%</div>
            <p>Service uptime across all cloud regions</p>
          </div>
          <div className="cd h">
            <div className="price" style={{ margin: "0 0 6px", fontSize: "30px" }}>256-bit</div>
            <p>Encryption in transit and at rest</p>
          </div>
          <div className="cd h">
            <div className="price" style={{ margin: "0 0 6px", fontSize: "30px" }}>Daily</div>
            <p>Automatic encrypted backups</p>
          </div>
          <div className="cd h">
            <div className="price" style={{ margin: "0 0 6px", fontSize: "30px" }}>50K+</div>
            <p>Active Indian businesses billing daily</p>
          </div>
        </div>

        {/* 3 Security Cards Side-by-Side */}
        <div className="security-cards-row">
          {/* Card 1: ISO 27001 */}
          <div className="cd security-card-box">
            <div className="security-card-icon">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/badges/iso-27001.jpg"
                alt="ISO 27001 Certified Information Security Management"
                width={72}
                height={72}
                className="w-[72px] h-[72px] rounded-full object-cover select-none pointer-events-none drop-shadow-sm"
              />
            </div>
            <div className="security-card-text">
              <h3>ISO 27001</h3>
              <p>
                ISO 27001 certified information security management. Your contracts and matter data stay confidential and intact.
              </p>
            </div>
          </div>

          {/* Card 2: SOC 2 Type 2 */}
          <div className="cd security-card-box">
            <div className="security-card-icon">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/badges/soc2-aicpa.jpg"
                alt="AICPA SOC 2 Type II Compliant"
                width={72}
                height={72}
                className="w-[72px] h-[72px] rounded-full object-cover select-none pointer-events-none drop-shadow-sm"
              />
            </div>
            <div className="security-card-text">
              <h3>SOC 2 Type 2 compliant.</h3>
              <p>
                Internal controls and data security practices audited against the highest industry standards.
              </p>
            </div>
          </div>

          {/* Card 3: Your data stays yours */}
          <div className="cd security-card-box security-card-wide-box">
            <div style={{ width: "100%" }}>
              <h3>Your data stays yours</h3>
              <p style={{ margin: "8px 0 16px", color: "#6b7280", fontSize: "13px", lineHeight: "1.5" }}>
                Give each person exactly the access they need, and see every change in an activity trail.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#374151" }}>
                  <span style={{ color: "#3b82f6", fontWeight: "bold" }}>✓</span> Role-based access for staff and your CA
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#374151" }}>
                  <span style={{ color: "#3b82f6", fontWeight: "bold" }}>✓</span> Activity trail of who did what, and when
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#374151" }}>
                  <span style={{ color: "#3b82f6", fontWeight: "bold" }}>✓</span> Export your data any time
                </li>
              </ul>
            </div>
            <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginTop: "auto", paddingTop: "12px" }}>
              <a
                className="btn dk"
                href="#/Company/security"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("Company", "security");
                }}
              >
                Read about security
              </a>
              <div className="mc" style={{ margin: 0, padding: "8px 14px", borderRadius: "10px", background: "#ffffff", border: "1px solid #e6e6ec", fontSize: "11px" }}>
                <span style={{ color: "#6b7280" }}>Access: </span>
                <b style={{ color: "#101114" }}>Granular RBAC</b>
              </div>
            </div>
          </div>
        </div>
      </section><section className="sec w">
        <div className="ch">
          <span className="pill"><i></i>Pricing</span>
          <h2>Simple Pricing for Every Business</h2>
          <p>Choose a plan that fits. Upgrade anytime as you grow.</p>
        </div>
        <AnimatedPricingCards onRegisterClick={() => { window.location.href = appRoute("/register"); }} />
        <div className="cta" style={{"marginTop":"26px"}}>
          <a className="btn lt" href="#/Pricing" onClick={(e) => { e.preventDefault(); onNavigate("Pricing"); }}>
            Compare all plans
          </a>
        </div>
      </section>
      <section className="sec w" id="how">
        <div className="ch">
          <span className="pill"><i></i>How It Works</span>
          <h2>Get Started in 3 Simple Steps</h2>
          <p>From sign-up to your first invoice in a few minutes.</p>
        </div>
        <FeaturesSteps />
      </section>

      <section className="sec w">
        <div className="gs">
          <div className="gc" style={{ alignItems: "flex-start", textAlign: "left" }}>
            <h2
              className="lg:whitespace-nowrap"
              style={{ fontSize: "clamp(24px, 2.3vw, 32px)", margin: "0 0 10px 0" }}
            >
              Start billing in under a minute
            </h2>
            <p style={{ margin: 0, maxWidth: "420px" }}>
              No password to remember. Enter your mobile number, verify with a one-time code and you are in.
            </p>
            <form
              className="pf"
              noValidate
              onSubmit={handlePhoneSubmit}
              style={{ position: "relative", width: "100%", maxWidth: "430px" }}
            >
              <div style={{ position: "relative", flex: 1, minWidth: 0, display: "flex", alignItems: "center" }}>
                <input
                  id="mobile-signup-input"
                  type="tel"
                  inputMode="numeric"
                  placeholder={showDemoOverlay ? "" : "Enter your mobile number"}
                  aria-label="Mobile number"
                  value={phone}
                  onFocus={() => setPhoneFocused(true)}
                  onBlur={() => setPhoneFocused(false)}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{ width: "100%" }}
                />
                {showDemoOverlay && (
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      pointerEvents: "none",
                      fontSize: "14px",
                      color: demoTyped ? "#101114" : "#8a8d95",
                      fontWeight: demoTyped ? 500 : 400,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                    }}
                  >
                    {demoTyped || "Enter your mobile number"}
                    {demoCharCount > 0 && demoCharCount < demoPhoneFull.length && (
                      <span
                        style={{
                          display: "inline-block",
                          width: "1.5px",
                          height: "15px",
                          background: "#3b6cf6",
                          marginLeft: "2px",
                          verticalAlign: "middle",
                        }}
                      />
                    )}
                  </span>
                )}
              </div>

              <button
                className="btn dk"
                type="submit"
                style={{
                  transform: arrowClicking ? "scale(0.94)" : "scale(1)",
                  transition: "transform 0.15s ease, background 0.2s ease",
                }}
              >
                Get Started
              </button>

              {/* Animated cursor arrow that glides to Get Started and clicks */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  right: showArrow ? "34px" : "96px",
                  bottom: showArrow ? "-8px" : "-22px",
                  opacity: showArrow ? 1 : 0,
                  transform: arrowClicking ? "scale(0.85)" : "scale(1)",
                  transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                  pointerEvents: "none",
                  zIndex: 20,
                  filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.18))",
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 3L19 10.5L12.5 12.8L9.8 19.5L5 3Z"
                    fill="#101114"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </form>
            <small>Free for 14 days. No credit card needed.</small>
          </div>
          <div className="ph c">
            <img src="/images/people/mobile-billing-card-v2.jpg" alt="Mobile billing and GST invoicing on Zobay Ledgers" />
            <div className="img-overlay" />
          </div>
        </div>
      </section>

      <section className="sec w">
        <div className="ch" style={{ textAlign: "center", marginBottom: "32px" }}>
          <span className="pill"><i></i>Customer Reviews</span>
          <h2 style={{ fontSize: "36px", fontWeight: "700", letterSpacing: "-0.03em", color: "#101114" }}>
            Trusted by Business Owners Across India
          </h2>
          <p style={{ color: "#6b6f76", fontSize: "16px", maxWidth: "620px", margin: "10px auto 0" }}>
            Discover why thousands of growing businesses and accountants choose Zobay Ledgers for everyday billing and books.
          </p>
        </div>

        <div className="testimonial-marquee-wrapper" aria-label="Customer testimonials">
          <div className="testimonial-marquee-track">
            {[...homeTestimonials, ...homeTestimonials].map((t, idx) => (
              <div key={idx} className="testimonial-card">
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                  <img
                    src={t.src}
                    alt={t.name}
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "1px solid #e6e6ec",
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <b style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#101114", lineHeight: "1.25" }}>
                      {t.name}
                    </b>
                    <span style={{ display: "block", fontSize: "12px", color: "#6b7280", marginTop: "2px" }}>
                      {t.handle || t.designation}
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: "13px", lineHeight: "1.6", color: "#4b5563", margin: 0 }}>
                  "{t.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section><section className="sec w"><div className="ch"><span className="pill"><i></i>News &amp; Blogs</span><h2>Insights to Help You Run a Smarter Business</h2><p>Guides on GST, accounting and growing your business.</p></div><div className="g3 bl"><a href="#" data-modal data-cat="GST"><div className="ph a"><img src="/images/people/blog-gst.jpg" alt="GST Invoicing Basics" /></div><small>GST · 5 min read</small><h3>GST Invoicing Basics Every Shop Owner Should Know</h3><em>Read More →</em><div className="art" hidden><p>Learn how top businesses manage tax compliance, prevent cash flow crunches, and automate invoicing workflows with Zobay Ledgers.</p><p>Zobay Ledgers helps small and mid-size businesses keep billing, GST, stock and accounts simple.</p></div></a><a href="#" data-modal data-cat="Accounting"><div className="ph b"><img src="/images/people/blog-cashflow.jpg" alt="Cash Flow Control" /></div><small>Accounting · 4 min read</small><h3>7 Simple Ways to Take Control of Your Cash Flow</h3><em>Read More →</em><div className="art" hidden><p>Learn how top businesses manage tax compliance, prevent cash flow crunches, and automate invoicing workflows with Zobay Ledgers.</p><p>Zobay Ledgers helps small and mid-size businesses keep billing, GST, stock and accounts simple.</p></div></a><a href="#" data-modal data-cat="Inventory"><div className="ph c"><img src="/images/people/blog-inventory.jpg" alt="Inventory Best Practices" /></div><small>Inventory · 6 min read</small><h3>How to Stop Running Out of Your Best-Selling Items</h3><em>Read More →</em><div className="art" hidden><p>Learn how top businesses manage tax compliance, prevent cash flow crunches, and automate invoicing workflows with Zobay Ledgers.</p><p>Zobay Ledgers helps small and mid-size businesses keep billing, GST, stock and accounts simple.</p></div></a></div><div className="cta" style={{"marginTop":"30px"}}><a className="btn dk" href="#/Resources/blog">See All Blogs</a></div></section><TerracottaCtaBanner
  heading="Ready to bill smarter?"
  subHeading="Start in under a minute."
  description="Join thousands of businesses on Zobay Ledgers. Free for 14 days, no card needed."
  onNavigate={onNavigate}
/>
    </div>
  );
}
