"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";

const SecurityIsometricCards = dynamic(() => import("./SecurityIsometricCards"), {
  ssr: false,
  loading: () => <div style={{ minHeight: "380px" }} aria-hidden="true" />,
});

export default function TrustSecuritySection() {
  return (
    <section className="security-fullscreen-section" id="security">
      <div className="container-x">
        <div className="ch" style={{ marginBottom: "40px" }}>
          <span className="pill">
            <i />
            Trust &amp; Security
          </span>
          <h2 style={{ color: "#ffffff" }}>Your data stays yours.</h2>
          <p style={{ color: "#B4C4E0", maxWidth: "520px" }}>
            Encrypted. Backed up daily. Visible only to people you invite.
          </p>
        </div>

        <Suspense fallback={<div style={{ minHeight: "380px" }} aria-hidden="true" />}>
          <SecurityIsometricCards />
        </Suspense>
      </div>
    </section>
  );
}
