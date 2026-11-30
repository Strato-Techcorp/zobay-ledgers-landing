"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import AnimatedPricingCards from "../AnimatedPricingCards";
import FeaturesBentoGrid from "../FeaturesBentoGrid";
import FeaturesSteps from "../FeaturesSteps";
import TerracottaCtaBanner from "../TerracottaCtaBanner";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";
import { PressureGrid } from "@/components/prestigeui/background-grid";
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

  /* Security & Compliance Section (Full Width Plain Black) */
  .security-fullscreen-section {
    width: 100vw;
    position: relative;
    left: 50%;
    right: 50%;
    margin-left: -50vw;
    margin-right: -50vw;
    background: #1f2127;
    color: #ffffff;
    padding: 64px 0;
    margin-top: 40px;
    margin-bottom: 40px;
    box-sizing: border-box;
  }

  /* Transparent Outline Pill with Blinking Green Dot */
  .security-fullscreen-section .pill {
    background: transparent !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    color: #ffffff !important;
    box-shadow: none !important;
    backdrop-filter: blur(4px);
    transition: all 0.25s ease;
  }

  .security-fullscreen-section .pill:hover {
    border-color: rgba(255, 255, 255, 0.45) !important;
    background: rgba(255, 255, 255, 0.05) !important;
  }

  .security-fullscreen-section .pill i {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    background: #10b981 !important;
    box-shadow: 0 0 8px rgba(16, 185, 129, 0.85) !important;
    animation: securityDotBlink 1.8s ease-in-out infinite !important;
  }

  @keyframes securityDotBlink {
    0%, 100% {
      opacity: 1;
      transform: scale(1);
      box-shadow: 0 0 8px rgba(16, 185, 129, 0.9), 0 0 2px rgba(16, 185, 129, 0.6);
    }
    50% {
      opacity: 0.2;
      transform: scale(0.8);
      box-shadow: 0 0 2px rgba(16, 185, 129, 0.15);
    }
  }

  .security-two-col-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    align-items: stretch;
  }

  /* Left Side: 3 Certificate Rows */
  .security-certs-stack {
    display: flex;
    flex-direction: column;
    gap: 14px;
    height: 100%;
    justify-content: space-between;
  }

  .security-cert-card {
    background: #14151a;
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 16px;
    padding: 20px 24px;
    display: flex;
    align-items: center;
    gap: 20px;
    transition: all 0.25s ease;
    box-sizing: border-box;
    flex: 1;
  }

  .security-cert-card:hover {
    background: #191a21;
    border-color: rgba(255, 255, 255, 0.22);
    transform: translateY(-2px);
    box-shadow: 0 14px 32px -4px rgba(0, 0, 0, 0.5);
  }

  .security-cert-icon-wrap {
    width: 60px;
    height: 60px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .security-cert-info {
    flex: 1;
    min-width: 0;
    text-align: left;
  }

  .security-cert-info h4 {
    font-size: 17px;
    font-weight: 600;
    color: #ffffff;
    letter-spacing: -0.01em;
    margin: 0 0 4px 0;
  }

  .security-cert-info p {
    font-size: 12.5px;
    line-height: 1.45;
    color: #9ca3af;
    margin: 0;
  }

  /* Right Side: Feature Panel (Your data stays yours - Same Dark Background & White Text) */
  .security-feature-panel {
    background: #14151a;
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 16px;
    padding: 32px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;
    box-sizing: border-box;
    transition: all 0.25s ease;
    text-align: left;
    color: #ffffff;
  }

  .security-feature-panel:hover {
    background: #191a21;
    border-color: rgba(255, 255, 255, 0.22);
    transform: translateY(-2px);
    box-shadow: 0 14px 32px -4px rgba(0, 0, 0, 0.5);
  }

  .security-feature-panel h3 {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: #ffffff;
    margin: 0 0 10px 0;
    line-height: 1.25;
  }

  .security-feature-panel p {
    font-size: 14px;
    line-height: 1.6;
    color: #9ca3af;
    margin: 0 0 24px 0;
  }

  .security-feature-panel ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .security-feature-panel li {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
    color: #e5e7eb;
    font-weight: 500;
    padding: 12px 16px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
  }

  .security-feature-check {
    width: 20px;
    height: 20px;
    border-radius: 9999px;
    background: rgba(16, 185, 129, 0.14);
    border: 1px solid rgba(16, 185, 129, 0.35);
    color: #10b981;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 700;
    flex-shrink: 0;
  }

  .security-feature-panel-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: auto;
    padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .security-feature-panel-actions .btn-sec {
    background: #ffffff;
    color: #101114;
    border-radius: 9999px;
    padding: 9px 20px;
    font-size: 12.5px;
    font-weight: 600;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
  }

  .security-feature-panel-actions .btn-sec:hover {
    background: #e5e7eb;
    transform: translateY(-1px);
  }

  .security-feature-panel-badge {
    margin: 0;
    padding: 7px 14px;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.14);
    font-size: 11.5px;
    color: #9ca3af;
  }

  .security-feature-panel-badge b {
    color: #ffffff;
    font-weight: 600;
  }

  @media (max-width: 900px) {
    .security-two-col-grid {
      grid-template-columns: 1fr !important;
      gap: 18px;
    }
    .security-fullscreen-section {
      padding: 48px 0 56px !important;
    }
  }

  @media (max-width: 1080px) {
    .security-compliance-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 16px;
    }
  }

  @media (max-width: 640px) {
    .security-compliance-grid {
      grid-template-columns: 1fr !important;
      gap: 16px;
    }
    .security-fullscreen-section {
      padding: 48px 0 56px !important;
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
      desc: "Bill at the counter in seconds.",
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
      desc: "Know every party's dues.",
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
      desc: "Track raw material to finished goods.",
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
      desc: "Quote, invoice, get paid.",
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
      desc: "Your whole business on one screen.",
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
      <PressureGrid
        className="bg-white cursor-crosshair select-none touch-pan-y"
        cellSize={24}
        accent="Cobalt"
        depth={1.0}
        interactive={true}
        ripples={true}
        idle={true}
        fadeEdges="bottom"
        strokeColor="rgba(0, 0, 0, 0.06)"
      >
        <section className="hero w home-hero">
          <h1 className="hero-animate-title" style={{ maxWidth: "860px" }}>
            Every invoice, tax split, and rupee—accounted for.
          </h1>
          <p className="hero-animate-desc" style={{ maxWidth: "680px" }}>
            One workspace for GST invoicing, e-way bills, inventory, and party ledgers—engineered so your team can bill in seconds and stay audit-ready every day.
          </p>
          <div className="cta hero-animate-cta pointer-events-auto">
            <a className="btn dk" href="/register">
              Get Started
            </a>
            <a className="btn lt" href="#how" data-scroll="how">
              See the Features
            </a>
          </div>
        </section>

        <div className="w">
          <div className="hv hero-animate-cards pointer-events-auto">
            <div
              className="ph a group transition-all duration-300 hover:-translate-y-1"
              style={{
                border: "1px solid #e6e6ec",
                boxShadow: "0 18px 44px rgba(16, 17, 20, 0.08)",
              }}
            >
              <img src="/images/hero/business-owner-realistic.jpg" alt="Zobay Ledgers Business Owner" />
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
                  <b style={{ fontSize: "12px" }}>Today&apos;s sales</b>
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
        </div>
      </PressureGrid>

      <div className="w">
        <div className="trust">Run by <b>owners across India</b></div>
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
      </div>
      <section className="sec w" id="features">
        <div className="ch">
          <span className="pill"><i></i>Product</span>
          <h2>Everything your business needs. Nothing it doesn&apos;t.</h2>
          <p>Sell, buy, ship and report from one screen.</p>
        </div>
        <FeaturesBentoGrid onNavigate={onNavigate} />
      </section>
      <section className="sec w">
        <div className="ch">
          <span className="pill"><i></i>Solutions</span>
          <h2>Built for how you sell.</h2>
          <p>Shop, factory, firm or freelance. Pick yours.</p>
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

      {/* Full Screen Width Plain Black Security Section */}
      <section className="security-fullscreen-section" id="security">
        <div className="w" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <div className="ch" style={{ marginBottom: "40px" }}>
            <span className="pill"><i></i>Trust &amp; Security</span>
            <h2 style={{ color: "#ffffff" }}>Your data stays yours.</h2>
            <p style={{ color: "#9ca3af", maxWidth: "520px" }}>
              Encrypted. Backed up daily. Visible only to people you invite.
            </p>
          </div>

          {/* 2-Side Layout like Solutions Section */}
          <div className="security-two-col-grid">
            {/* Side 1: Certificate Cards Stack (SOC 2 Type II, ISO 27001, Cyber Security) */}
            <div className="security-certs-stack">
              {/* Cert 1: SOC 2 Type II */}
              <div className="security-cert-card group">
                <div className="security-cert-icon-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/badges/hd_soc2-shield-clean.png"
                    alt="SOC 2 Type II Security Controls"
                    width={60}
                    height={60}
                    className="w-[60px] h-[60px] object-contain transition-transform duration-300 group-hover:scale-105 select-none pointer-events-none"
                  />
                </div>
                <div className="security-cert-info">
                  <h4>SOC 2 Type II</h4>
                  <p>Independent audit verifying rigorous security, confidentiality, and data controls.</p>
                </div>
              </div>

              {/* Cert 2: ISO 27001 */}
              <div className="security-cert-card group">
                <div className="security-cert-icon-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/badges/hd_iso27001-clean.png"
                    alt="ISO 27001 Certified Information Security"
                    width={60}
                    height={60}
                    className="w-[60px] h-[60px] object-contain transition-transform duration-300 group-hover:scale-105 select-none pointer-events-none"
                  />
                </div>
                <div className="security-cert-info">
                  <h4>ISO 27001</h4>
                  <p>Certified Information Security Management System built to keep your ledger data intact.</p>
                </div>
              </div>

              {/* Cert 3: Cyber Security */}
              <div className="security-cert-card group">
                <div className="security-cert-icon-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/badges/hd_cyber-security-clean.png"
                    alt="Cyber Security Protection"
                    width={60}
                    height={60}
                    className="w-[60px] h-[60px] object-contain transition-transform duration-300 group-hover:scale-105 select-none pointer-events-none"
                  />
                </div>
                <div className="security-cert-info">
                  <h4>Cyber Security</h4>
                  <p>Continuous threat monitoring, automated backups, and 256-bit encryption in transit and rest.</p>
                </div>
              </div>
            </div>

            {/* Side 2: Your data stays yours (Matching Dark Background & White Text) */}
            <div className="security-feature-panel">
              <h3>Your data stays yours</h3>
              <p>
                Give each person exactly the access they need, and see every change in an activity trail.
              </p>
              <ul>
                <li>
                  <span className="security-feature-check" aria-hidden="true">✓</span>
                  Role-based access for staff and your CA
                </li>
                <li>
                  <span className="security-feature-check" aria-hidden="true">✓</span>
                  Activity trail of who did what, and when
                </li>
                <li>
                  <span className="security-feature-check" aria-hidden="true">✓</span>
                  Export your data any time
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section><section className="sec w">
        <div className="ch">
          <span className="pill"><i></i>Pricing</span>
          <h2>Pay for what you use. Start free.</h2>
          <p>14-day trial on paid plans. No card. Cancel anytime.</p>
        </div>
        <AnimatedPricingCards onRegisterClick={() => { window.location.href = appRoute("/register"); }} />
        <div className="cta" style={{ "marginTop": "26px" }}>
          <a className="btn lt" href="#/Pricing" onClick={(e) => { e.preventDefault(); onNavigate("Pricing"); }}>
            Compare all plans
          </a>
        </div>
      </section>
      <section className="sec w" id="how">
        <div className="ch">
          <span className="pill"><i></i>How it works</span>
          <h2>Live in 3 steps.</h2>
          <p>Sign-up to first invoice in minutes.</p>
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
              Start billing in 60 seconds.
            </h2>
            <p style={{ margin: 0, maxWidth: "420px" }}>
              Mobile number. OTP. You&apos;re in.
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
            <small>Free for 14 days. No card.</small>
          </div>
          <div className="ph c">
            <img src="/images/people/mobile-billing-card-v2.jpg" alt="Mobile billing and GST invoicing on Zobay Ledgers" />
            <div className="img-overlay" />
          </div>
        </div>
      </section>

      <section className="sec w">
        <div className="ch" style={{ textAlign: "center", marginBottom: "32px" }}>
          <span className="pill"><i></i>Reviews</span>
          <h2 style={{ fontSize: "36px", fontWeight: "700", letterSpacing: "-0.03em", color: "#101114" }}>
            Owners say it better.
          </h2>
          <p style={{ color: "#6b6f76", fontSize: "16px", maxWidth: "620px", margin: "10px auto 0" }}>
            Real words from people who bill with Zobay Ledger.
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
      </section><section className="sec w"><div className="ch"><span className="pill"><i></i>Learn</span><h2>Guides for sharper business.</h2><p>GST, cash flow and stock, in plain words.</p></div><div className="g3 bl"><a href="#" data-modal data-cat="GST"><div className="ph a"><img src="/images/people/blog-gst.jpg" alt="GST Invoicing Basics" /></div><small>GST · 5 min read</small><h3>GST invoicing basics for shop owners</h3><em>Read more <ArrowRight size={13} strokeWidth={2} aria-hidden="true" /></em><div className="art" hidden><p>Learn how top businesses manage tax compliance, prevent cash flow crunches, and automate invoicing workflows with Zobay Ledgers.</p><p>Zobay Ledgers helps small and mid-size businesses keep billing, GST, stock and accounts simple.</p></div></a><a href="#" data-modal data-cat="Accounting"><div className="ph b"><img src="/images/people/blog-cashflow.jpg" alt="Cash Flow Control" /></div><small>Accounting · 4 min read</small><h3>7 ways to control your cash flow</h3><em>Read more <ArrowRight size={13} strokeWidth={2} aria-hidden="true" /></em><div className="art" hidden><p>Learn how top businesses manage tax compliance, prevent cash flow crunches, and automate invoicing workflows with Zobay Ledgers.</p><p>Zobay Ledgers helps small and mid-size businesses keep billing, GST, stock and accounts simple.</p></div></a><a href="#" data-modal data-cat="Inventory"><div className="ph c"><img src="/images/people/blog-inventory.jpg" alt="Inventory Best Practices" /></div><small>Inventory · 6 min read</small><h3>Stop running out of best sellers</h3><em>Read more <ArrowRight size={13} strokeWidth={2} aria-hidden="true" /></em><div className="art" hidden><p>Learn how top businesses manage tax compliance, prevent cash flow crunches, and automate invoicing workflows with Zobay Ledgers.</p><p>Zobay Ledgers helps small and mid-size businesses keep billing, GST, stock and accounts simple.</p></div></a></div><div className="cta" style={{ "marginTop": "30px" }}><a className="btn dk" href="#/Resources/blog">See all blogs</a></div></section><TerracottaCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
