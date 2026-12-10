"use client";

import React, { useEffect, useState } from "react";
import { Cookie, Settings2, X } from "lucide-react";

export interface CookiePreferences {
  essential: true;
  preferences: boolean;
  analytics: boolean;
  updatedAt: string;
}

export const COOKIE_STORAGE_KEY = "zobay_cookie_consent";

export function readCookiePreferences(): CookiePreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      essential: true,
      preferences: Boolean(parsed.preferences),
      analytics: Boolean(parsed.analytics),
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveCookiePreferences(prefs: Omit<CookiePreferences, "essential" | "updatedAt">) {
  if (typeof window === "undefined") return;
  const payload: CookiePreferences = {
    essential: true,
    preferences: prefs.preferences,
    analytics: prefs.analytics,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
    window.dispatchEvent(new CustomEvent("zobay:cookie-consent-updated", { detail: payload }));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

interface CookieConsentProps {
  onNavigate: (page: string, sec?: string) => void;
  showToast?: (msg: string) => void;
}

export default function CookieConsent({ onNavigate, showToast }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState(true);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    const existing = readCookiePreferences();
    if (!existing) {
      const timer = window.setTimeout(() => setVisible(true), 600);
      return () => window.clearTimeout(timer);
    }
    setPreferences(existing.preferences);
    setAnalytics(existing.analytics);
  }, []);

  useEffect(() => {
    const onOpenSettings = () => {
      const existing = readCookiePreferences();
      if (existing) {
        setPreferences(existing.preferences);
        setAnalytics(existing.analytics);
      }
      setShowCustomize(true);
      setVisible(true);
    };
    window.addEventListener("zobay:open-cookie-settings", onOpenSettings);
    return () => window.removeEventListener("zobay:open-cookie-settings", onOpenSettings);
  }, []);

  if (!visible) return null;

  const handleAcceptAll = () => {
    saveCookiePreferences({ preferences: true, analytics: true });
    setVisible(false);
    setShowCustomize(false);
    showToast?.("Cookie preferences saved.");
  };

  const handleEssentialOnly = () => {
    saveCookiePreferences({ preferences: false, analytics: false });
    setPreferences(false);
    setAnalytics(false);
    setVisible(false);
    setShowCustomize(false);
    showToast?.("Essential cookies only saved.");
  };

  const handleSaveCustom = () => {
    saveCookiePreferences({ preferences, analytics });
    setVisible(false);
    setShowCustomize(false);
    showToast?.("Cookie preferences updated.");
  };

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-[420px] z-[950] rounded-2xl border border-[#e5e7eb] bg-white/95 backdrop-blur-md p-5 shadow-[0_18px_48px_rgba(10,38,69,0.14)] text-[#0F2B5E]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#f4f5f7] text-[#0F2B5E]">
            <Cookie size={16} strokeWidth={1.8} />
          </span>
          <div>
            <h2 className="text-[14px] font-semibold tracking-[-0.01em] text-[#0F2B5E]">
              Cookies &amp; Privacy
            </h2>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss cookie banner"
          className="rounded-lg p-1 text-[#5B6B85] hover:bg-[#f3f4f6] hover:text-[#0F2B5E] transition-colors cursor-pointer"
        >
          <X size={15} />
        </button>
      </div>

      <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#5B6B85]">
        We use essential cookies to keep Zobay Ledgers secure and running smoothly, and optional cookies to remember preferences and improve performance.{" "}
        <a
          href="/Cookies"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("Cookies");
          }}
          className="text-[#0F2B5E] underline underline-offset-2 hover:text-[#1A8A9E]"
        >
          Cookie Policy
        </a>
      </p>

      {showCustomize && (
        <div className="mt-3.5 space-y-2.5 rounded-xl border border-[#e5e7eb] bg-[#F5F8FC] p-3 text-[12.5px]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="font-medium text-[#0F2B5E]">Essential cookies</div>
              <div className="text-[11.5px] text-[#5B6B85]">Required for login, security &amp; billing</div>
            </div>
            <span className="rounded-full bg-[#e5e7eb] px-2.5 py-0.5 text-[11px] font-medium text-[#374151]">
              Always on
            </span>
          </div>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <div className="font-medium text-[#0F2B5E]">Preferences</div>
              <div className="text-[11.5px] text-[#5B6B85]">Remembers layout &amp; language choices</div>
            </div>
            <input
              type="checkbox"
              checked={preferences}
              onChange={(e) => setPreferences(e.target.checked)}
              className="h-4 w-4 accent-[#0F2B5E] cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <div className="font-medium text-[#0F2B5E]">Analytics</div>
              <div className="text-[11.5px] text-[#5B6B85]">Helps us improve speed &amp; reliability</div>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="h-4 w-4 accent-[#0F2B5E] cursor-pointer"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleAcceptAll}
          className="rounded-[8px] bg-[#0F2B5E] px-4 py-2 text-[12px] font-medium text-white hover:bg-[#23252c] transition-colors cursor-pointer"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={handleEssentialOnly}
          className="rounded-[8px] border border-[#D5DEEC] bg-white px-3.5 py-2 text-[12px] font-medium text-[#0F2B5E] hover:bg-[#f4f5f7] transition-colors cursor-pointer"
        >
          Essential only
        </button>
        {showCustomize ? (
          <button
            type="button"
            onClick={handleSaveCustom}
            className="sm:ml-auto rounded-[8px] bg-[#1A8A9E] px-3.5 py-2 text-[12px] font-medium text-white hover:bg-[#2554d9] transition-colors cursor-pointer"
          >
            Save
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowCustomize(true)}
            className="sm:ml-auto inline-flex items-center gap-1.5 rounded-[8px] px-2.5 py-2 text-[12px] font-medium text-[#5B6B85] hover:text-[#0F2B5E] transition-colors cursor-pointer"
          >
            <Settings2 size={13} />
            Customize
          </button>
        )}
      </div>
    </aside>
  );
}
