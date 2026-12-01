"use client";

import React from "react";

export function TermsView({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="legal-view container-x" style={{ paddingTop: 48, paddingBottom: 80 }}>
      <span className="pill"><i></i>Legal</span>
      <h1 style={{ fontSize: 36, fontWeight: 600, margin: "16px 0 8px", letterSpacing: "-0.03em" }}>Terms of Service</h1>
      <p style={{ color: "#6b6f76", fontSize: 13, marginBottom: 32 }}>Last updated: January 2026</p>
      
      <div style={{ lineHeight: 1.7, color: "#2b2d31", fontSize: 14, display: "flex", flexDirection: "column", gap: 24 }}>
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>1. Acceptance of Terms</h2>
          <p>By accessing or using Zobay Ledgers (&ldquo;the Service&rdquo;), operated by Zobay Technologies India Pvt Ltd, you agree to be bound by these Terms of Service. If you are entering into these terms on behalf of a business or legal entity, you represent that you have authority to bind that entity.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>2. Description of Service</h2>
          <p>Zobay Ledgers provides cloud-based accounting, GST billing, inventory management, and reporting software for businesses. We reserve the right to update, modify, or enhance features of the Service to comply with tax regulations and product improvements.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>3. User Accounts and Security</h2>
          <p>You are responsible for maintaining the confidentiality of your login credentials, OTP codes, and active sessions. You agree to notify us immediately at support@zobayledger.com upon discovering any unauthorized access to your account.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>4. Data Ownership and Privacy</h2>
          <p>You retain full ownership of all business transactions, invoices, customer records, and financial data uploaded to the Service. We process your data solely in accordance with our Privacy Policy and applicable Indian data protection laws.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>5. Subscriptions and Payments</h2>
          <p>Paid subscriptions are billed on a recurring monthly or annual basis. You may cancel your subscription at any time through the billing settings. All fees are exclusive of applicable GST unless explicitly stated otherwise.</p>
        </section>
      </div>

      <div style={{ marginTop: 40, borderTop: "1px solid #e6e6ec", paddingTop: 24 }}>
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
      <p style={{ color: "#6b6f76", fontSize: 13, marginBottom: 32 }}>Last updated: January 2026</p>

      <div style={{ lineHeight: 1.7, color: "#2b2d31", fontSize: 14, display: "flex", flexDirection: "column", gap: 24 }}>
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>1. Information We Collect</h2>
          <p>We collect information you provide directly to us: your business name, GSTIN, registered phone number, email address, invoice details, inventory items, and transaction logs necessary to generate accounting books.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>2. How We Use Your Information</h2>
          <p>We use your information exclusively to operate the billing platform, verify mobile OTP authentications, generate GST compliance filings, generate E-Way Bills, and provide customer support.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>3. Data Storage &amp; Residency</h2>
          <p>All financial records and user personal data are stored in encrypted cloud databases located within Indian territory (AWS Mumbai Region), complying with all RBI and government data sovereignty mandates.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>4. Data Security</h2>
          <p>We utilize 256-bit TLS encryption in transit and AES-256 encryption at rest, along with daily automated encrypted backups and strict role-based access management.</p>
        </section>
      </div>

      <div style={{ marginTop: 40, borderTop: "1px solid #e6e6ec", paddingTop: 24 }}>
        <button className="btn dk" onClick={() => onNavigate?.("Home")}>Return to Home</button>
      </div>
    </div>
  );
}

export function CookiesView({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="legal-view container-x" style={{ paddingTop: 48, paddingBottom: 80 }}>
      <span className="pill"><i></i>Cookies</span>
      <h1 style={{ fontSize: 36, fontWeight: 600, margin: "16px 0 8px", letterSpacing: "-0.03em" }}>Cookie Policy</h1>
      <p style={{ color: "#6b6f76", fontSize: 13, marginBottom: 32 }}>Last updated: January 2026</p>

      <div style={{ lineHeight: 1.7, color: "#2b2d31", fontSize: 14, display: "flex", flexDirection: "column", gap: 24 }}>
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>1. What Are Cookies</h2>
          <p>Cookies are small text files placed on your computer or mobile device when you visit our website. They enable the service to remember your active session, language, and theme preferences.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>2. Cookies We Use</h2>
          <p>We use strictly essential cookies for secure login authentication, CSRF token validation, and load balancing across server instances. We do not sell user behavioral data to third-party ad networks.</p>
        </section>
      </div>

      <div style={{ marginTop: 40, borderTop: "1px solid #e6e6ec", paddingTop: 24 }}>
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
      <p style={{ color: "#6b6f76", fontSize: 13, marginBottom: 32 }}>Last updated: January 2026</p>

      <div style={{ lineHeight: 1.7, color: "#2b2d31", fontSize: 14, display: "flex", flexDirection: "column", gap: 24 }}>
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>1. 14-Day Free Trial</h2>
          <p>Every new account begins with a 14-day fully featured free trial without requiring a credit card or debit card. You are under no obligation to upgrade upon trial completion.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>2. Subscription Cancellations</h2>
          <p>You can cancel your paid subscription plan at any time through your Account Settings. Upon cancellation, your access remains active until the end of the current billing cycle.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: "#101114" }}>3. Refund Requests</h2>
          <p>If you experience any billing discrepancies or technical outages that prevent software usage, contact support@zobayledger.com within 7 days of the charge for an evaluation and prompt refund.</p>
        </section>
      </div>

      <div style={{ marginTop: 40, borderTop: "1px solid #e6e6ec", paddingTop: 24 }}>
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
      <p style={{ color: "#6b6f76", fontSize: 15, marginBottom: 32 }}>The requested section or resource could not be found. Please check the link or return to our home page.</p>
      <button className="btn dk" onClick={() => onNavigate?.("Home")}>Go to Home</button>
    </div>
  );
}
