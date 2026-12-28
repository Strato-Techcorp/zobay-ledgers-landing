"use client";

import React, { Suspense, useState, useEffect, useLayoutEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import ZobayLogo from "./ZobayLogo";
import "@/app/landing.css";
import { appRoute } from "@/lib/appUrl";

import HomeHubView from "./views/HomeHubView";

const ProductHubView = dynamic(() => import("./views/ProductHubView"));
const FeaturesView = dynamic(() => import("./views/FeaturesView"));
const SolutionsHubView = dynamic(() => import("./views/SolutionsHubView"));
const PricingHubView = dynamic(() => import("./views/PricingHubView"));
const ResourcesHubView = dynamic(() => import("./views/ResourcesHubView"));
const CompanyHubView = dynamic(() => import("./views/CompanyHubView"));
const ContactUsHubView = dynamic(() => import("./views/ContactUsHubView"));
const BookDemoHubView = dynamic(() => import("./views/BookDemoHubView"));
const TermsView = dynamic(() => import("./views/LegalHubViews").then((m) => m.TermsView));
const PrivacyView = dynamic(() => import("./views/LegalHubViews").then((m) => m.PrivacyView));
const CookiesView = dynamic(() => import("./views/LegalHubViews").then((m) => m.CookiesView));
const RefundView = dynamic(() => import("./views/LegalHubViews").then((m) => m.RefundView));
const NotFoundHubView = dynamic(() => import("./views/LegalHubViews").then((m) => m.NotFoundHubView));
const ZobayMotionFooter = dynamic(() => import("./ZobayMotionFooter"));
const CookieConsent = dynamic(() => import("./CookieConsent"), { ssr: false });

// Aliases mapping old or deep links to [hubPage, sectionId]
const ALIAS: Record<string, [string, string]> = {
  Invoicing: ["Product", "invoicing"],
  GST: ["Product", "gst"],
  Eway: ["Product", "eway"],
  Einvoice: ["Product", "einvoice"],
  Purchases: ["Product", "purchases"],
  Inventory: ["Product", "inventory"],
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
  Company: ["About", "about"],
  Careers: ["About", "careers"],
  Partners: ["About", "partners"],
  Security: ["About", "security"],
};

const CANONICAL_PAGES: Record<string, string> = {
  home: "Home",
  product: "Product",
  features: "Features",
  solutions: "Solutions",
  pricing: "Pricing",
  resources: "Resources",
  about: "About",
  contact: "Contact",
  bookdemo: "BookDemo",
  terms: "Terms",
  privacy: "Privacy",
  cookies: "Cookies",
  refund: "Refund",
  signup: "Signup",
  login: "Login",
};

const ALIAS_LOWER: Record<string, [string, string]> = Object.fromEntries(
  Object.entries(ALIAS).map(([k, v]) => [k.toLowerCase(), v])
);

function resolveRoute(page?: string, sec?: string): [string, string] {
  const rawPage = (page || "Home").trim();
  const lower = rawPage.toLowerCase();
  if (ALIAS_LOWER[lower]) {
    const [aPage, aSec] = ALIAS_LOWER[lower];
    return [aPage, sec || aSec];
  }
  if (CANONICAL_PAGES[lower]) {
    return [CANONICAL_PAGES[lower], sec || ""];
  }
  return [rawPage, sec || ""];
}

function formatRoutePath(page: string, sec?: string): string {
  if (page === "About") {
    return !sec || sec === "about" ? "/About" : `/About/${sec}`;
  }
  return sec ? `/${page}/${sec}` : `/${page}`;
}

interface ZobayLandingProps {
  initialPage?: string;
  initialSec?: string;
}

export default function ZobayLanding({ initialPage = "Home", initialSec = "" }: ZobayLandingProps) {
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;

  const [resolvedInitPage, resolvedInitSec] = resolveRoute(initialPage, initialSec);

  // Active page & section state
  const [currentPage, setCurrentPage] = useState<string>(resolvedInitPage);
  const [currentSec, setCurrentSec] = useState<string>(resolvedInitSec);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentPageRef = useRef(currentPage);
  currentPageRef.current = currentPage;
  const currentSecRef = useRef(currentSec);
  currentSecRef.current = currentSec;
  const prevPageRef = useRef(currentPage);
  const [showUp, setShowUp] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [modalData, setModalData] = useState<{ tag?: string; title: string; content: React.ReactNode } | null>(null);
  const modalCloseButtonRef = useRef<HTMLButtonElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const scrollToTopInstant = () => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  const scrollToPosition = (target: number | HTMLElement | string, offset = 0) => {
    if (typeof window === "undefined") return;
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
      return;
    }
    const el =
      typeof target === "string"
        ? document.getElementById(target.replace(/^#/, ""))
        : target;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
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
    const [resolvedPage, resolvedSec] = resolveRoute(page, sec);

    if (resolvedPage === "Signup") {
      window.location.href = appRoute("/register");
      return;
    }
    if (resolvedPage === "Login") {
      window.location.href = appRoute("/login");
      return;
    }

    const samePageAndSec = resolvedPage === currentPageRef.current && resolvedSec === currentSecRef.current;
    setCurrentPage(resolvedPage);
    setCurrentSec(resolvedSec);
    setMobileMenuOpen(false);
    if (typeof window !== "undefined") {
      const nextPath = formatRoutePath(resolvedPage, resolvedSec);
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState(null, "", nextPath);
      }
      const selfScrollingHub =
        resolvedPage === "Solutions" ||
        resolvedPage === "Product" ||
        resolvedPage === "Resources" ||
        resolvedPage === "About";
      if (resolvedSec) {
        if (!selfScrollingHub || samePageAndSec) {
          setTimeout(() => {
            const target =
              document.getElementById("s-" + resolvedSec) ||
              document.getElementById("f-" + resolvedSec) ||
              document.getElementById(resolvedSec);
            if (target) {
              const fbOffset = window.innerWidth < 1024 ? -136 : -84;
              const offset = target.classList.contains("fb") ? fbOffset : -116;
              scrollToPosition(target, offset);
            }
          }, 100);
        }
      } else {
        scrollToTopInstant();
      }
    }
  };

  useLayoutEffect(() => {
    const pageChanged = prevPageRef.current !== currentPage;
    prevPageRef.current = currentPage;
    if (pageChanged || !currentSec) {
      scrollToTopInstant();
    }
  }, [currentPage, currentSec]);

  // Parse URL path on mount and popstate (also upgrades legacy #/... URLs cleanly)
  useEffect(() => {
    const syncFromLocation = (isPopState = false) => {
      const rawHash = window.location.hash || "";
      let rawPath = "";

      if (rawHash.startsWith("#/")) {
        rawPath = rawHash.replace(/^#\/?/, "").split("?")[0];
      } else {
        rawPath = window.location.pathname.replace(/^\/+|\/+$/g, "");
      }

      const parts = rawPath ? rawPath.split("/").filter(Boolean) : [];
      const [page, sec] = resolveRoute(parts[0], parts[1]);

      if (page === "Signup") {
        window.location.href = appRoute("/register");
        return;
      }
      if (page === "Login") {
        window.location.href = appRoute("/login");
        return;
      }

      const cleanPath = formatRoutePath(page, sec);
      const isRootHome = window.location.pathname === "/" && page === "Home" && !sec && !rawHash;
      if (rawHash.startsWith("#/") || (!isRootHome && window.location.pathname !== cleanPath)) {
        window.history.replaceState(null, "", cleanPath);
      }

      if (page === currentPageRef.current && sec === currentSecRef.current) {
        return;
      }

      setCurrentPage(page);
      setCurrentSec(sec);
      setMobileMenuOpen(false);

      const selfScrollingHub =
        page === "Solutions" ||
        page === "Product" ||
        page === "Resources" ||
        page === "About";
      if (sec) {
        if (!selfScrollingHub) {
          setTimeout(() => {
            const target =
              document.getElementById("s-" + sec) ||
              document.getElementById("f-" + sec) ||
              document.getElementById(sec);
            if (target) {
              const fbOffset = window.innerWidth < 1024 ? -136 : -84;
              const offset = target.classList.contains("fb") ? fbOffset : -116;
              scrollToPosition(target, offset);
            }
          }, 120);
        }
      } else {
        scrollToTopInstant();
      }
    };

    syncFromLocation(false);
    const onPopState = () => syncFromLocation(true);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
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

  // Keep the active tab (.on) visible in horizontal mobile sidebar (.sd) as content scrolls
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sd = document.querySelector<HTMLElement>(".sd");
    if (!sd) return;

    let lastActiveEl: HTMLElement | null = null;

    const scrollActiveTabIntoView = (behavior: ScrollBehavior = "smooth") => {
      if (sd.scrollWidth <= sd.clientWidth + 2) return;
      const activeLink = sd.querySelector<HTMLElement>("a.on");
      if (!activeLink || activeLink === lastActiveEl) return;
      lastActiveEl = activeLink;

      const sdRect = sd.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      const targetLeft = Math.max(
        0,
        sd.scrollLeft + (linkRect.left - sdRect.left) - (sdRect.width - linkRect.width) / 2
      );
      sd.scrollTo({ left: targetLeft, behavior });
    };

    scrollActiveTabIntoView("auto");

    const observer = new MutationObserver(() => {
      scrollActiveTabIntoView("smooth");
    });
    observer.observe(sd, { subtree: true, attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, [currentPage]);

  // Lightweight IntersectionObserver for below-the-fold section & grid reveals (replaces GSAP ScrollTrigger)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let observer: IntersectionObserver | null = null;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const setupReveals = () => {
      const viewportH = window.innerHeight || 800;
      const isMobile = window.innerWidth < 768;
      const revealY = isMobile ? 12 : 22;
      const revealDuration = isMobile ? "420ms" : "600ms";

      const revealBlocks = Array.from(
        document.querySelectorAll<HTMLElement>(
          "main .sec .ch, main .sec .sh, main .sec .cb, main .sec .gs, main .sec .tm, main .sec .faq, main .fs .fh, main .fs .cd.wide, main .fs .tm, main .fs .acc, main .fs .sky"
        )
      );
      const cardGrids = Array.from(
        document.querySelectorAll<HTMLElement>(
          "main .g2, main .g3, main .g4, main .st4, main .tlv, main .security-cards-row"
        )
      );

      // Batch all layout reads before any style writes to avoid forced reflows
      const blocksBelowFold = revealBlocks.filter(
        (el) => el.getBoundingClientRect().top > viewportH * 0.98
      );
      const gridsBelowFold = cardGrids.filter(
        (grid) => grid.children.length > 0 && grid.getBoundingClientRect().top > viewportH * 0.98
      );

      if (blocksBelowFold.length === 0 && gridsBelowFold.length === 0) return;

      const gridSet = new Set<Element>(gridsBelowFold);

      blocksBelowFold.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = `translate3d(0, ${revealY}px, 0)`;
      });
      gridsBelowFold.forEach((grid) => {
        Array.from(grid.children).forEach((child) => {
          const el = child as HTMLElement;
          el.style.opacity = "0";
          el.style.transform = `translate3d(0, ${revealY}px, 0)`;
        });
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target as HTMLElement;
            observer?.unobserve(target);

            if (gridSet.has(target)) {
              const staggerMs = isMobile ? 40 : 60;
              Array.from(target.children).forEach((child, idx) => {
                const el = child as HTMLElement;
                el.style.transition = `transform ${revealDuration} cubic-bezier(0.22, 1, 0.36, 1) ${idx * staggerMs}ms, opacity ${revealDuration} ease-out ${idx * staggerMs}ms`;
                el.style.opacity = "1";
                el.style.transform = "translate3d(0, 0, 0)";
              });
            } else {
              target.style.transition = `transform ${revealDuration} cubic-bezier(0.22, 1, 0.36, 1), opacity ${revealDuration} ease-out`;
              target.style.opacity = "1";
              target.style.transform = "translate3d(0, 0, 0)";
            }
          });
        },
        { threshold: 0.02, rootMargin: "0px 0px -2% 0px" }
      );

      blocksBelowFold.forEach((el) => observer?.observe(el));
      gridsBelowFold.forEach((grid) => observer?.observe(grid));
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(setupReveals, { timeout: 200 });
    } else {
      timeoutId = setTimeout(setupReveals, 120);
    }

    return () => {
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
      observer?.disconnect();
    };
  }, [currentPage]);

  // Global click delegator for links, modals, interactive solutions, pricing, etc.
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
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
            scrollToPosition(section, -116);
            history.replaceState(null, "", sdLink.getAttribute("href") || "");
          }
        }
        return;
      }

      // Modal trigger
      const mdTrigger = target.closest<HTMLElement>("[data-modal]");
      if (mdTrigger) {
        e.preventDefault();
        const h =
          mdTrigger.getAttribute("data-modal-title") ||
          mdTrigger.querySelector("h3")?.textContent ||
          "Preview";
        const chip =
          mdTrigger.getAttribute("data-modal-tag") ||
          mdTrigger.querySelector(".chip")?.textContent ||
          mdTrigger.getAttribute("data-cat") ||
          "";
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

      // Internal path navigation links (also handles legacy #/ links)
      const a = target.closest<HTMLAnchorElement>('a[href^="/"], a[href^="#/"]');
      if (a) {
        if (
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          e.button !== 0 ||
          a.target === "_blank" ||
          a.hasAttribute("download")
        ) {
          return;
        }
        const href = a.getAttribute("href");
        if (href) {
          const clean = href.replace(/^(?:#\/?|\/)/, "").split("?")[0];
          // Let external/static files or dashboard links behave normally
          if (!clean || /\.[a-z0-9]+$/i.test(clean) || clean.startsWith("dashboard")) {
            if (clean === "") {
              e.preventDefault();
              navigateTo("Home");
            }
            return;
          }
          const [p, s] = clean.split("/");
          if (p === "Signup" || p === "register") {
            e.preventDefault();
            window.location.href = appRoute("/register");
            return;
          }
          if (p === "Login" || p === "login") {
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
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const onFormSubmit = async (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement;
      if (!f) return;
      e.preventDefault();

      if (f.classList.contains("nl")) {
        const inp = f.querySelector<HTMLInputElement>("input");
        const email = inp?.value.trim() || "";
        if (!EMAIL_RE.test(email)) {
          showToast("Please enter a valid email address");
          inp?.focus();
          return;
        }
        try {
          const res = await fetch("/api/newsletter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            showToast(data.error || "Unable to subscribe right now.");
            return;
          }
          f.reset();
          showToast(data.message || "Subscribed! Check your inbox.");
        } catch {
          showToast("Network error. Please try again.");
        }
        return;
      }

      if (f.classList.contains("pf")) {
        const inp = f.querySelector<HTMLInputElement>("input");
        const raw = (inp?.value || "").trim();
        if (!/^[6-9]\d{9}$/.test(raw)) {
          showToast("Enter a valid 10-digit mobile number");
          inp?.focus();
          return;
        }
        f.reset();
        window.location.href = appRoute(`/register?phone=${raw}`);
        return;
      }

      const controls = Array.from(
        f.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
          "input, textarea, select"
        )
      );

      const fields: Array<{ label: string; type: string; value: string; required: boolean }> = [];
      for (const ctrl of controls) {
        const val = ctrl.value.trim();
        const isRequired = ctrl.hasAttribute("required");
        const label =
          ctrl.getAttribute("aria-label") ||
          ctrl.getAttribute("placeholder") ||
          ctrl.name ||
          "Field";

        if (isRequired && !val) {
          showToast("Please fill in all required fields.");
          ctrl.focus();
          return;
        }
        if (ctrl instanceof HTMLInputElement && ctrl.type === "email" && val && !EMAIL_RE.test(val)) {
          showToast("Please enter a valid email address.");
          ctrl.focus();
          return;
        }
        fields.push({
          label,
          type: ctrl instanceof HTMLInputElement ? ctrl.type : ctrl.tagName.toLowerCase(),
          value: val,
          required: isRequired,
        });
      }

      const k = f.dataset.k || "contact";
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind: k, fields }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(data.error || "Please check your inputs and try again.");
          return;
        }
        f.reset();
        showToast(data.message || "Thanks! We will get back to you shortly.");
      } catch {
        showToast("Network error. Please try again.");
      }
    };

    document.addEventListener("submit", onFormSubmit as any);
    return () => document.removeEventListener("submit", onFormSubmit as any);
  }, []);

  // Escape key closes modal and mobile menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        setMobileMenuOpen(false);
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
            <header className="nav container-x">
            <a className="logo cursor-pointer shrink-0" href="/Home" onClick={(e) => { e.preventDefault(); navigateTo("Home"); }}>
              <ZobayLogo variant="light" />
            </a>

            <nav id="main-nav" className={`nv ${mobileMenuOpen ? "open" : ""}`} aria-label="Main Navigation">
              <div className="ni">
                <a href="/Home" className={currentPage === "Home" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Home"); }}>
                  Home
                </a>
              </div>
              <div className="ni">
                <a href="/Product" className={currentPage === "Product" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Product"); }}>
                  Product
                </a>
              </div>
              <div className="ni">
                <a href="/Solutions" className={currentPage === "Solutions" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Solutions"); }}>
                  Solutions
                </a>
              </div>
              <div className="ni">
                <a href="/Pricing" className={currentPage === "Pricing" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Pricing"); }}>
                  Pricing
                </a>
              </div>
              <div className="ni">
                <a href="/Resources" className={currentPage === "Resources" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Resources"); }}>
                  Resources
                </a>
              </div>
              <div className="ni">
                <a href="/Contact" className={currentPage === "Contact" ? "act" : ""} onClick={(e) => { e.preventDefault(); navigateTo("Contact"); }}>
                  Contact Us
                </a>
              </div>
              <div className="ni mobile-only-login">
                <a href={appRoute("/login")}>
                  Log in
                </a>
              </div>
            </nav>

            <div className="nr">
              <a href={appRoute("/login")}>Log in</a>
              <a
                className="btn dk sm"
                href={appRoute("/register")}
              >
                Get Started
              </a>
              <button
                type="button"
                data-testid="mobile-toggle"
                className={`hb ${mobileMenuOpen ? "open" : ""}`}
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
          {currentPage !== "Home" && (
            <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
              {currentPage === "Product" && (
                <ProductHubView onNavigate={navigateTo} activeSec={currentSec} />
              )}
              {currentPage === "Features" && (
                <FeaturesView onNavigate={navigateTo} />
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
              {currentPage === "About" && (
                <CompanyHubView onNavigate={navigateTo} showToast={showToast} activeSec={currentSec} />
              )}
              {currentPage === "Contact" && (
                <ContactUsHubView onNavigate={navigateTo} />
              )}
              {currentPage === "BookDemo" && (
                <BookDemoHubView showToast={showToast} />
              )}
              {currentPage === "Terms" && <TermsView onNavigate={navigateTo} />}
              {currentPage === "Privacy" && <PrivacyView onNavigate={navigateTo} />}
              {currentPage === "Cookies" && <CookiesView onNavigate={navigateTo} showToast={showToast} />}
              {currentPage === "Refund" && <RefundView onNavigate={navigateTo} />}
              {!["Home", "Product", "Features", "Solutions", "Pricing", "Resources", "About", "Contact", "BookDemo", "Terms", "Privacy", "Cookies", "Refund"].includes(currentPage) && (
                <NotFoundHubView onNavigate={navigateTo} />
              )}
            </Suspense>
          )}
        </main>

        {/* ===================== FOOTER ===================== */}
        <Suspense fallback={null}>
          <ZobayMotionFooter onNavigate={navigateTo} />
        </Suspense>

        {/* ===================== COOKIE CONSENT ===================== */}
        <CookieConsent onNavigate={navigateTo} showToast={showToast} />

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
          className={`up fixed bottom-4 right-4 ${showUp ? "on" : ""}`}
          aria-label="Back to top"
          onClick={() => scrollToPosition(0)}
        >
          ↑
        </button>
      </div>
    </div>
  );
}
