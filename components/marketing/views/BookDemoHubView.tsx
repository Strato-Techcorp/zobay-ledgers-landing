"use client";
import React, { useState, useEffect } from "react";

const DEMO_STEPS = [
  { num: "01", title: "Tell us how you bill.", desc: "Share how your team invoices today." },
  { num: "02", title: "Watch a live walkthrough.", desc: "See invoices, stock and reports." },
  { num: "03", title: "Pick the plan that fits.", desc: "Choose what works for your team." },
];

export default function BookDemoHubView({ showToast }: { showToast: (m: string) => void }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % DEMO_STEPS.length);
    }, 3500);
    return () => clearInterval(id);
  }, [activeStep]);

  return (
    <div className="bookdemo-hub-view">
      <section className="hero hero-wide" style={{ backgroundImage: 'url("/images/hero/hero-product.jpg")' }}>
        <span className="pill"><i></i>Book a demo</span>
        <h1>See it work on your business.</h1>
        <p>20 minutes. Live. No slides.</p>
        <div className="cta">
          <a className="btn dk" href="/register">Get Started Free</a>
          <a className="btn lt" href="#/Pricing">Pricing</a>
        </div>
      </section>
      <section className="sec w">
        <div className="g2">
          <div>
            <div className="ls" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                {DEMO_STEPS.map((step, idx) => (
                  <div
                    key={step.num}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveStep(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveStep(idx);
                      }
                    }}
                    className={`lr ${activeStep === idx ? "on" : ""}`}
                    style={{ cursor: "pointer" }}
                  >
                    <span>{step.num}</span>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "none" }} className="ph b">
                <img src="/images/people/team-2.jpg" alt="Product Specialist" />
                <div className="img-overlay" />
                <div className="stat">20 min<small>walkthrough</small></div>
              </div>
            </div>
          </div>
          <form className="form" data-k="demo" noValidate>
            <label>Full name</label>
            <input required type="text" placeholder="Your name" />
            <label>Work email</label>
            <input required type="email" placeholder="you@company.com" />
            <label>Business name</label>
            <input required type="text" placeholder="Tell us about your business" />
            <label>Team size</label>
            <select required>
              <option value="">Select team size</option>
              <option>1–5</option>
              <option>6–20</option>
              <option>21–100</option>
              <option>100+</option>
            </select>
            <button className="btn dk" type="submit">Book My Demo</button>
          </form>
        </div>
      </section>
    </div>
  );
}
