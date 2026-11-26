"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "@/app/landing.css";
import { appRoute } from "@/lib/appUrl";

import HomeHubView from "./views/HomeHubView";
import ProductHubView from "./views/ProductHubView";
import SolutionsHubView from "./views/SolutionsHubView";
import PricingHubView from "./views/PricingHubView";
import ResourcesHubView from "./views/ResourcesHubView";
import CompanyHubView from "./views/CompanyHubView";
import BookDemoHubView from "./views/BookDemoHubView";
import { TermsView, PrivacyView, CookiesView, RefundView, NotFoundHubView } from "./views/LegalHubViews";
import ZobayMotionFooter from "./ZobayMotionFooter";

// Aliases mapping old or deep links to [hubPage, sectionId]
const ALIAS: Record<string, [string, string]> = {
  Invoicing: ["Product", "invoicing"],
  GST: ["Product", "gst"],
  Purchases: ["Product", "purchases"],
  Inventory: ["Product", "inventory"],
  Features: ["Product", "features"],
  Accounting: ["Product", "accounting"],
  Parties: ["Product", "parties"],
  Staff: ["Product", "staff"],
  Store: ["Product", "store"],
  Retail: ["Solutions", "retail"],
  Wholesale: ["Solutions", "wholesale"],
  Manufacturing: ["Solutions", "manufacturing"],
  Services: ["Solutions", "services"],
  BusinessOwners: ["Solutions", "businessowners"],
  Blog: ["Resources", "blog"],
  InvoiceTemplates: ["Resources", "templates"],
  GSTGuide: ["Resources", "gstguide"],
  HelpCentre: ["Resources", "help"],
  CustomerStories: ["Resources", "stories"],
  About: ["Company", "about"],
  Careers: ["Company", "careers"],
  Contact: ["Company", "contact"],
  Partners: ["Company", "partners"],
  Security: ["Company", "security"],
};

export default function ZobayLanding() {
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;

  // Active page & section state
  const [currentPage, setCurrentPage] = useState<string>("Home");
  const [currentSec, setCurrentSec] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentPageRef = useRef(currentPage);
  currentPageRef.current = currentPage;
  const currentSecRef = useRef(currentSec);
  currentSecRef.current = currentSec;
  const [showUp, setShowUp] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [modalData, setModalData] = useState<{ tag?: string; title: string; content: React.ReactNode } | null>(null);
  const modalCloseButtonRef = useRef<HTMLButtonElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth momentum scrolling
  useEffect(() => {
    if (typeof window === "undefined" || typeof ResizeObserver === "undefined") return;

    // Respect user's motion preferences
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.25,
      infinite: false,
    });

    lenisRef.current = lenis;
    (window as any).__lenis = lenis;

    // Sync Lenis scroll events with GSAP ScrollTrigger
    lenis.on("scroll", () => {
      try {
        ScrollTrigger.update();
      } catch (_) {}
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if ((window as any).__lenis === lenis) {
        delete (window as any).__lenis;
      }
    };
  }, []);

  const scrollToPosition = (target: number | HTMLElement | string, offset = 0) => {
    if (typeof window === "undefined") return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 1.15 });
    } else {
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else if (typeof target === "string") {
        const el = document.getElementById(target.replace(/^#/, ""));
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 3200);
  };

  const openModal = (tag: string, title: string, content: React.ReactNode, triggerEl?: HTMLElement) => {
    triggerElementRef.current = triggerEl || (typeof document !== "undefined" ? (document.activeElement as HTMLElement) : null);
    setModalData({ tag, title, content });
  };

  const closeModal = () => {
    setModalData(null);
    if (triggerElementRef.current) {
      triggerElementRef.current.focus?.();
      triggerElementRef.current = null;
    }
  };

  useEffect(() => {
    if (modalData && modalCloseButtonRef.current) {
      modalCloseButtonRef.current.focus();
    }
  }, [modalData]);

  // Navigate function
  const navigateTo = (page: string, sec?: string) => {
    setCurrentPage(page);
    setCurrentSec(sec || "");
    setMobileMenuOpen(false);
    if (typeof window !== "undefined") {
      const hash = sec ? `#/${page}/${sec}` : `#/${page}`;
      window.location.hash = hash;
      if (sec) {
        setTimeout(() => {
          const target = document.getElementById("s-" + sec) || document.getElementById(sec);
          if (target) {
            scrollToPosition(target, -90);
          }
        }, 100);
      } else {
        scrollToPosition(0);
      }
    }
  };

  // Parse URL hash on mount and hashchange
  useEffect(() => {
    const handleHash = (e?: any) => {
      const raw = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0] || "Home";
      const parts = raw.split("/");
      let page = parts[0] || "Home";
      let sec = parts[1] || "";

      if (ALIAS[page]) {
        const [aPage, aSec] = ALIAS[page];
        page = aPage;
        sec = aSec;
      }

      if (page === "Signup") {
        window.location.href = appRoute("/register");
        return;
      }
      if (page === "Login") {
        window.location.href = appRoute("/login");
        return;
      }

      if (e?.type === "hashchange" && page === currentPageRef.current && sec === currentSecRef.current) {
        return;
      }

      setCurrentPage(page);
      setCurrentSec(sec);
      setMobileMenuOpen(false);

      if (sec) {
        setTimeout(() => {
          const target = document.getElementById("s-" + sec) || document.getElementById(sec);
          if (target) {
            scrollToPosition(target, -90);
          }
        }, 120);
      } else {
        scrollToPosition(0);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Optimized scroll listener for back-to-top and sidebar spy
  useEffect(() => {
    let ticking = false;
    const showUpRef = { current: false };

    const updateScrollState = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;

      const nextShowUp = scrollY > 250;
      if (nextShowUp !== showUpRef.current) {
        showUpRef.current = nextShowUp;
        setShowUp(nextShowUp);
      }

      // Sidebar scroll spy (only executes if .sd sidebar is present on the page)
      const sd = document.querySelector(".sd");
      if (sd) {
        const links = Array.from(sd.querySelectorAll<HTMLAnchorElement>("a[data-s]"));
        let activeIndex = -1;
        const y = 160;

        for (let idx = 0; idx < links.length; idx++) {
          const sId = links[idx].getAttribute("data-s");
          if (!sId) continue;
          const sectionEl = document.getElementById("s-" + sId);
          if (sectionEl) {
            const rect = sectionEl.getBoundingClientRect();
            if (rect.top <= y) {
              activeIndex = idx;
            }
          }
        }

        if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 10) {
          activeIndex = links.length - 1;
        }

        links.forEach((link, idx) => {
          link.classList.toggle("on", idx === activeIndex);
        });
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateScrollState();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  // Scroll-driven hero parallax & below-the-fold section reveals (entrance handled cleanly by CSS slideInTop)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Hero scroll-driven parallax & subtle fade (explicit fromTo guarantees opacity: 1 at scroll 0)
      const hero = document.querySelector("main .hero");
      if (hero) {
        gsap.fromTo(
          hero,
          { y: 0, opacity: 1 },
          {
            y: -26,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top 72px",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      // 2. Hero showcase cards scroll parallax (Home page)
      const heroCards = document.querySelector("main .hv");
      if (heroCards) {
        gsap.fromTo(
          heroCards,
          { y: 0, scale: 1 },
          {
            y: -20,
            scale: 0.98,
            ease: "none",
            scrollTrigger: {
              trigger: heroCards,
              start: "top 80%",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      const viewportH = window.innerHeight || 800;

      // 3. Smooth scroll-reveal for below-the-fold section blocks (never hides above-the-fold text)
      const revealBlocks = document.querySelectorAll(
        "main .sec .ch, main .sec .sh, main .sec .cb, main .sec .gs, main .sec .tm, main .sec .faq, main .fs .fh, main .fs .cd.wide, main .fs .tm, main .fs .acc, main .fs .sky"
      );
      revealBlocks.forEach((el) => {
        if (el.getBoundingClientRect().top <= viewportH * 0.95) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              el,
              { y: 22, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", clearProps: "transform,opacity" }
            );
          },
        });
      });

      // 4. Staggered scroll-reveal for below-the-fold grid cards
      const cardGrids = document.querySelectorAll(
        "main .g2, main .g3, main .g4, main .st4, main .tlv, main .security-cards-row"
      );
      cardGrids.forEach((grid) => {
        if (grid.getBoundingClientRect().top <= viewportH * 0.95) return;
        const items = Array.from(grid.children);
        if (items.length === 0) return;
        ScrollTrigger.create({
          trigger: grid,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              items,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power2.out", clearProps: "transform,opacity" }
            );
          },
        });
      });
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [currentPage]);

  // Global click delegator for links, modals, interactive solutions, pricing, etc.
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Scroll to id
      const sc = target.closest<HTMLElement>("[data-scroll]");
      if (sc) {
        e.preventDefault();
        const scId = sc.getAttribute("data-scroll");
        if (scId) {
          const el = document.getElementById(scId);
          if (el) scrollToPosition(el, -90);
        }
        return;
      }

      // Sidebar link click
      const sdLink = target.closest<HTMLAnchorElement>(".sd a[data-s]");
      if (sdLink) {
        e.preventDefault();
        const sId = sdLink.getAttribute("data-s");
        if (sId) {
          const section = document.getElementById("s-" + sId);
          if (section) {
            scrollToPosition(section, -96);
            history.replaceState(null, "", sdLink.getAttribute("href") || "");
          }
        }
        return;
      }

      // Modal trigger
      const mdTrigger = target.closest<HTMLElement>("[data-modal]");
      if (mdTrigger) {
        e.preventDefault();
        const h = mdTrigger.querySelector("h3")?.textContent || mdTrigger.textContent?.replace("Preview", "").trim() || "Preview";
        const chip = mdTrigger.querySelector(".chip")?.textContent || mdTrigger.getAttribute("data-cat") || "";
        const art = mdTrigger.querySelector(".art")?.innerHTML || "";
        openModal(chip, h, <div dangerouslySetInnerHTML={{ __html: art }} />);
        return;
      }

      // Direct /login and /register links redirect to main app via .env
      const directAuthLink = target.closest<HTMLAnchorElement>('a[href^="/login"], a[href^="/register"]');
      if (directAuthLink) {
        const rawHref = directAuthLink.getAttribute("href");
        if (rawHref) {
          e.preventDefault();
          window.location.href = appRoute(rawHref);
          return;
        }
      }

      // Hash navigation links inside page
      const a = target.closest<HTMLAnchorElement>('a[href^="#/"]');
      if (a) {
        const href = a.getAttribute("href");
        if (href) {
          const clean = href.replace(/^#\/?/, "");
          const [p, s] = clean.split("/");
          if (p === "Signup") {
            e.preventDefault();
            window.location.href = appRoute("/register");
            return;
          }
          if (p === "Login") {
            e.preventDefault();
            window.location.href = appRoute("/login");
            return;
          }
          if (p) {
            e.preventDefault();
            navigateTo(p, s);
          }
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  // Pricing handled cleanly via AnimatedPricingCards component

  // Blog category filter on Resources page
  useEffect(() => {
    const bf = document.getElementById("blogf");
    if (!bf) return;

    const onFilterClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button");
      if (!b) return;
      bf.querySelectorAll("button").forEach((btn) => btn.classList.toggle("on", btn === b));
      const cat = b.dataset.f;
      document.querySelectorAll<HTMLElement>("#s-blog .bl a").forEach((a) => {
        a.hidden = cat !== "All" && a.dataset.cat !== cat;
      });
    };

    bf.addEventListener("click", onFilterClick);
    return () => bf.removeEventListener("click", onFilterClick);
  }, [currentPage]);

  // Help search filter on Resources page
  useEffect(() => {
    const hs = document.getElementById("hs") as HTMLInputElement | null;
    if (!hs) return;

    const onSearch = () => {
      const q = hs.value.toLowerCase();
      document.querySelectorAll<HTMLElement>("#hc .cd, #hf details").forEach((el) => {
        el.style.display = (el.textContent || "").toLowerCase().includes(q) ? "" : "none";
      });
    };

    hs.addEventListener("input", onSearch);
    return () => hs.removeEventListener("input", onSearch);
  }, [currentPage]);

  // Forms submission handler
  useEffect(() => {
    const onFormSubmit = (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement;
      if (!f) return;
      e.preventDefault();

      if (f.classList.contains("nl")) {
        const inp = f.querySelector<HTMLInputElement>("input");
        if (!inp || !/^[^s@]+@[^s@]+.[^s@]+$/.test(inp.value.trim())) {
          showToast("Please enter a valid email address");
          return;
        }
        f.reset();
        showToast("Subscribed! Check your inbox (demo).");
        return;
      }

      if (f.classList.contains("pf")) {
        const inp = f.querySelector<HTMLInputElement>("input");
        const v = (inp?.value || "").replace(/\D/g, "");
        const clean = v.slice(-10);
        if (!/^[6-9]\d{9}$/.test(clean)) {
          showToast("Enter a valid 10-digit mobile number");
          return;
        }
        f.reset();
        router.push(`/register?phone=${clean}`);
        return;
      }

      const k = f.dataset.k;
      let msg = "Thanks! We will get back to you shortly.";
      if (k === "contact") msg = "Message sent. We usually reply within one business day.";
      else if (k === "demo") msg = "Demo request received. We will confirm by email.";
      else if (k === "partner") msg = "Application received. We will be in touch within two business days.";
      f.reset();
      showToast(msg);
    };

    document.addEventListener("submit", onFormSubmit as any);
    return () => document.removeEventListener("submit", onFormSubmit as any);
  }, [router]);

  // Escape key closes modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="landing-root">
      {/* SVG Symbols */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="per" viewBox="0 0 100 110">
          <circle cx="50" cy="34" r="20" fill="currentColor" />
          <path d="M8 110c0-30 18-44 42-44s42 14 42 44z" fill="currentColor" />
        </symbol>
      </svg>

      <div className="page">
        {/* ===================== NAVBAR (Fixed Header) ===================== */}
        <div className="navbar-holder">
          <div className="navbar">
            <header className="nav">
            <a className="logo cursor-pointer" href="#/Home" onClick={(e) => { e.preventDefault(); navigateTo("Home"); }}>
              <span className="mk">Z</span>Zobay Ledgers
            </a>

            <nav id="main-nav" className={`nv ${mobileMenuOpen ? "open" : ""}`} aria-label="Main Navigation">
              <div className="ni">
                <a href="#/Home" className={currentPage === "Home" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Home"); }}>
                  Home
                </a>
              </div>
              <div className="ni">
                <a href="#/Product" className={currentPage === "Product" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Product"); }}>
                  Product
                </a>
              </div>
              <div className="ni">
                <a href="#/Solutions" className={currentPage === "Solutions" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Solutions"); }}>
                  Solutions
                </a>
              </div>
              <div className="ni">
                <a href="#/Pricing" className={currentPage === "Pricing" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Pricing"); }}>
                  Pricing
                </a>
              </div>
              <div className="ni">
                <a href="#/Resources" className={currentPage === "Resources" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Resources"); }}>
                  Resources
                </a>
              </div>
              <div className="ni">
                <a href="#/Company" className={currentPage === "Company" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Company"); }}>
                  Company
                </a>
              </div>
            </nav>

            <div className="nr">
              <a href={appRoute("/login")}>Log in</a>
              <a className="btn dk sm" href={appRoute("/register")}>
                Get Started
              </a>
              <button
                type="button"
                data-testid="mobile-toggle"
                className="hb"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="main-nav"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileMenuOpen((prev) => !prev);
                }}
              >
                <i /><i />
              </button>
            </div>
          </header>
          </div>
        </div>

        {/* ===================== MAIN VIEWS ===================== */}
        <main>
          {currentPage === "Home" && (
            <HomeHubView onNavigate={navigateTo} onOpenModal={openModal} showToast={showToast} />
          )}
          {currentPage === "Product" && (
            <ProductHubView onNavigate={navigateTo} activeSec={currentSec} />
          )}
          {currentPage === "Solutions" && (
            <SolutionsHubView onNavigate={navigateTo} activeSec={currentSec} />
          )}
          {currentPage === "Pricing" && (
            <PricingHubView onNavigate={navigateTo} />
          )}
          {currentPage === "Resources" && (
            <ResourcesHubView onNavigate={navigateTo} onOpenModal={openModal} activeSec={currentSec} />
          )}
          {currentPage === "Company" && (
            <CompanyHubView onNavigate={navigateTo} showToast={showToast} activeSec={currentSec} />
          )}
          {currentPage === "BookDemo" && (
            <BookDemoHubView showToast={showToast} />
          )}
          {currentPage === "Terms" && <TermsView onNavigate={navigateTo} />}
          {currentPage === "Privacy" && <PrivacyView onNavigate={navigateTo} />}
          {currentPage === "Cookies" && <CookiesView onNavigate={navigateTo} />}
          {currentPage === "Refund" && <RefundView onNavigate={navigateTo} />}
          {!["Home", "Product", "Solutions", "Pricing", "Resources", "Company", "BookDemo", "Terms", "Privacy", "Cookies", "Refund"].includes(currentPage) && (
            <NotFoundHubView onNavigate={navigateTo} />
          )}
        </main>

        {/* ===================== FOOTER ===================== */}
        <ZobayMotionFooter onNavigate={navigateTo} />

        {/* ===================== GLOBAL MODAL ===================== */}
        <div
          className={`md ${modalData ? "on" : ""}`}
          id="md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mt"
          aria-hidden={!modalData}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="mb">
            <button
              ref={modalCloseButtonRef}
              className="x"
              aria-label="Close modal"
              onClick={closeModal}
            >
              ×
            </button>
            {modalData?.tag && <span className="chip b" id="mg">{modalData.tag}</span>}
            <h3 id="mt">{modalData?.title}</h3>
            <div id="mbody">{modalData?.content}</div>
          </div>
        </div>

        {/* ===================== TOAST NOTIFICATION ===================== */}
        <div className={`toast ${toastMsg ? "on" : ""}`} id="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>

        {/* ===================== SCROLL TO TOP BUTTON ===================== */}
        <button
          className={`up ${showUp ? "on" : ""}`}
          aria-label="Back to top"
          onClick={() => scrollToPosition(0)}
        >
          ↑
        </button>
      </div>
    </div>
  );
}
