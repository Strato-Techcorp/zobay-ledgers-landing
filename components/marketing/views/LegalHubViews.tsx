"use client";

import React, { useEffect, useState } from "react";
import { readCookiePreferences, saveCookiePreferences } from "../CookieConsent";

export function TermsView({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="legal-view container-x" style={{ paddingTop: 48, paddingBottom: 80 }}>
      <span className="pill"><i></i>Legal</span>
      <h1 style={{ fontSize: 36, fontWeight: 600, margin: "16px 0 8px", letterSpacing: "-0.03em" }}>Terms of Service</h1>
      <p style={{ color: "#5B6B85", fontSize: 13, marginBottom: 32 }}>Last updated: January 2026</p>
      
      <div style={{ lineHeight: 1.7, color: "#12365E", fontSize: 14, display: "flex", flexDirection: "column", gap: 24 }}>
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>1. Acceptance of Terms</h2>
          <p>By accessing or using Zobay Ledgers (&ldquo;the Service&rdquo;), operated by Zobay (a Fortune Techcorp company), you agree to be bound by these Terms of Service. If you are entering into these terms on behalf of a business or legal entity, you represent that you have authority to bind that entity.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>2. Description of Service</h2>
          <p>Zobay Ledgers provides cloud-based accounting, GST billing, inventory management, and reporting software for businesses. We reserve the right to update, modify, or enhance features of the Service to comply with tax regulations and product improvements.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>3. User Accounts and Security</h2>
          <p>You are responsible for maintaining the confidentiality of your login credentials, OTP codes, and active sessions. You agree to notify us immediately at support.ledgers@zobay.in upon discovering any unauthorized access to your account.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>4. Data Ownership and Privacy</h2>
          <p>You retain full ownership of all business transactions, invoices, customer records, and financial data uploaded to the Service. We process your data solely in accordance with our Privacy Policy and applicable Indian data protection laws.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>5. Subscriptions and Payments</h2>
          <p>Paid subscriptions are billed on a recurring monthly or annual basis. You may cancel your subscription at any time through the billing settings. All fees are exclusive of applicable GST unless explicitly stated otherwise.</p>
        </section>
      </div>

      <div style={{ marginTop: 40, borderTop: "1px solid #D5DEEC", paddingTop: 24 }}>
        <button className="btn dk" onClick={() => onNavigate?.("Home")}>Return to Home</button>
      </div>
    </div>
  );
}

export function PrivacyView({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="legal-view container-x" style={{ paddingTop: 48, paddingBottom: 80 }}>
      <span className="pill"><i></i>Privacy</span>
      <h1 style={{ fontSize: 36, fontWeight: 600, margin: "16px 0 8px", letterSpacing: "-0.03em" }}>Privacy Policy</h1>
      <p style={{ color: "#5B6B85", fontSize: 13, marginBottom: 32 }}>Last updated: January 2026</p>

      <div style={{ lineHeight: 1.7, color: "#12365E", fontSize: 14, display: "flex", flexDirection: "column", gap: 24 }}>
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>1. Information We Collect</h2>
          <p>We collect information you provide directly to us: your business name, GSTIN, registered phone number, email address, invoice details, inventory items, and transaction logs necessary to generate accounting books.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>2. How We Use Your Information</h2>
          <p>We use your information exclusively to operate the billing platform, verify mobile OTP authentications, generate GST compliance filings, generate E-Way Bills, and provide customer support.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>3. Data Storage &amp; Residency</h2>
          <p>All financial records and user personal data are stored in encrypted cloud databases located within Indian territory (AWS Mumbai Region), complying with all RBI and government data sovereignty mandates.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>4. Data Security</h2>
          <p>We utilize 256-bit TLS encryption in transit and AES-256 encryption at rest, along with daily automated encrypted backups and strict role-based access management.</p>
        </section>
      </div>

      <div style={{ marginTop: 40, borderTop: "1px solid #D5DEEC", paddingTop: 24 }}>
        <button className="btn dk" onClick={() => onNavigate?.("Home")}>Return to Home</button>
      </div>
    </div>
  );
}

export function CookiesView({
  onNavigate,
  showToast,
}: {
  onNavigate?: (page: string) => void;
  showToast?: (msg: string) => void;
}) {
  const [preferences, setPreferences] = useState(true);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    const sync = () => {
      const existing = readCookiePreferences();
      if (existing) {
        setPreferences(existing.preferences);
        setAnalytics(existing.analytics);
      }
    };
    sync();
    window.addEventListener("zobay:cookie-consent-updated", sync);
    return () => window.removeEventListener("zobay:cookie-consent-updated", sync);
  }, []);

  const handleSave = () => {
    saveCookiePreferences({ preferences, analytics });
    showToast?.("Cookie preferences saved.");
  };

  return (
    <div className="legal-view container-x" style={{ paddingTop: 48, paddingBottom: 80 }}>
      <span className="pill"><i></i>Cookies</span>
      <h1 style={{ fontSize: 36, fontWeight: 600, margin: "16px 0 8px", letterSpacing: "-0.03em" }}>Cookie Policy</h1>
      <p style={{ color: "#5B6B85", fontSize: 13, marginBottom: 32 }}>Last updated: January 2026</p>

      <div style={{ lineHeight: 1.7, color: "#12365E", fontSize: 14, display: "flex", flexDirection: "column", gap: 24 }}>
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>1. What Are Cookies</h2>
          <p>Cookies are small text files placed on your computer or mobile device when you visit our website. They enable the service to remember your active session, language, and theme preferences.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>2. Cookies We Use</h2>
          <p>We use strictly essential cookies for secure login authentication, CSRF token validation, and load balancing across server instances. Optional preference and analytics cookies help us remember your layout settings and measure product reliability. We do not sell user behavioral data to third-party ad networks.</p>
        </section>

        <section className="rounded-2xl border border-[#D5DEEC] bg-[#F5F8FC] p-6">
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 6, color: "#0A2645" }}>3. Manage Cookie Preferences</h2>
          <p style={{ color: "#5B6B85", fontSize: 13.5, marginBottom: 16 }}>
            Choose which optional cookies you allow on this browser. Essential cookies remain active so core billing and security features work reliably.
          </p>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#D5DEEC] bg-white px-4 py-3">
              <div>
                <div className="font-semibold text-[#0A2645]">Essential Cookies</div>
                <div className="text-xs text-[#5B6B85]">Authentication, session security, and CSRF protection.</div>
              </div>
              <span className="rounded-full bg-[#D5DEEC] px-3 py-1 text-xs font-medium text-[#374151]">Always on</span>
            </div>

            <label className="flex items-center justify-between gap-4 rounded-xl border border-[#D5DEEC] bg-white px-4 py-3 cursor-pointer">
              <div>
                <div className="font-semibold text-[#0A2645]">Preference Cookies</div>
                <div className="text-xs text-[#5B6B85]">Remembers your UI settings, selected tabs, and display preferences.</div>
              </div>
              <input
                type="checkbox"
                checked={preferences}
                onChange={(e) => setPreferences(e.target.checked)}
                className="h-4 w-4 accent-[#0A2645] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-4 rounded-xl border border-[#D5DEEC] bg-white px-4 py-3 cursor-pointer">
              <div>
                <div className="font-semibold text-[#0A2645]">Analytics Cookies</div>
                <div className="text-xs text-[#5B6B85]">Helps us understand page performance and improve stability.</div>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="h-4 w-4 accent-[#0A2645] cursor-pointer"
              />
            </label>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" className="btn dk sm" onClick={handleSave}>
              Save Preferences
            </button>
            <button
              type="button"
              className="btn lt sm"
              onClick={() => {
                setPreferences(true);
                setAnalytics(true);
                saveCookiePreferences({ preferences: true, analytics: true });
                showToast?.("All cookies accepted.");
              }}
            >
              Accept All
            </button>
          </div>
        </section>
      </div>

      <div style={{ marginTop: 40, borderTop: "1px solid #D5DEEC", paddingTop: 24 }}>
        <button className="btn dk" onClick={() => onNavigate?.("Home")}>Return to Home</button>
      </div>
    </div>
  );
}

export function RefundView({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="legal-view container-x" style={{ paddingTop: 48, paddingBottom: 80 }}>
      <span className="pill"><i></i>Refunds</span>
      <h1 style={{ fontSize: 36, fontWeight: 600, margin: "16px 0 8px", letterSpacing: "-0.03em" }}>Cancellation &amp; Refund Policy</h1>
      <p style={{ color: "#5B6B85", fontSize: 13, marginBottom: 32 }}>Last updated: January 2026</p>

      <div style={{ lineHeight: 1.7, color: "#12365E", fontSize: 14, display: "flex", flexDirection: "column", gap: 24 }}>
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>1. 14-Day Free Trial</h2>
          <p>Paid plans (Business and Enterprise) begin with a 14-day free trial without requiring a credit card or debit card, while the Starter plan is free to use. You are under no obligation to upgrade upon trial completion.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>2. Subscription Cancellations</h2>
          <p>You can cancel your paid subscription plan at any time through your Account Settings. Upon cancellation, your access remains active until the end of the current billing cycle.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#0A2645" }}>3. Refund Requests</h2>
          <p>If you experience any billing discrepancies or technical outages that prevent software usage, contact support.ledgers@zobay.in within 7 days of the charge for an evaluation and prompt refund.</p>
        </section>
      </div>

      <div style={{ marginTop: 40, borderTop: "1px solid #D5DEEC", paddingTop: 24 }}>
        <button className="btn dk" onClick={() => onNavigate?.("Home")}>Return to Home</button>
      </div>
    </div>
  );
}

export function NotFoundHubView({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="legal-view container-x" style={{ paddingTop: 80, paddingBottom: 80, textAlign: "center" }}>
      <span className="pill"><i></i>404</span>
      <h1 style={{ fontSize: 44, fontWeight: 600, margin: "20px 0 12px", letterSpacing: "-0.03em" }}>Page Not Found</h1>
      <p style={{ color: "#5B6B85", fontSize: 15, marginBottom: 32 }}>The requested section or resource could not be found. Please check the link or return to our home page.</p>
      <button className="btn dk" onClick={() => onNavigate?.("Home")}>Go to Home</button>
    </div>
  );
}
