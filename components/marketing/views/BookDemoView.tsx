"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";
import Link from "next/link";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function BookDemoView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero w" style={{ backgroundImage: 'url("/images/hero/hero-product.jpg")' }}><span className="pill"><i></i>Book a Demo</span><h1>See Zobay Ledgers in Action.</h1><p>A 20-minute walkthrough tailored to your business.</p><div className="cta"><a className="btn dk" href={appRoute("/register")}>Get Started Free</a><a className="btn lt" onClick={(e) => { e.preventDefault(); onNavigate("Pricing"); }}>Pricing</a></div></section><section className="sec w"><div className="g2"><div><div className="ls" style={{"gridTemplateColumns":"1fr"}}><div><div className="lr on"><span>01</span><div><h4>Understand your needs</h4><p>Tell us how you bill today.</p></div></div><div className="lr"><span>02</span><div><h4>Live walkthrough</h4><p>See invoices, stock and reports.</p></div></div><div className="lr"><span>03</span><div><h4>Plan and pricing</h4><p>Choose a plan that fits.</p></div></div></div><div style={{"display":"none"}} className="ph b"><img src="/images/people/team-2.jpg" alt="Product Specialist" /><div className="img-overlay" /><div className="stat">20 min<small>walkthrough</small></div></div></div></div><form className="form" data-k="demo" noValidate><label>Full name</label><input required type="text" placeholder="Your name" /><label>Work email</label><input required type="email" placeholder="you@company.com" /><label>Business name</label><input required type="text" placeholder="Tell us about your business" /><label>Team size</label><select required><option value="">Select team size</option><option>1–5</option><option>6–20</option><option>21–100</option><option>100+</option></select><button className="btn dk" type="submit">Book My Demo</button></form></div></section>
    </>
  );
}
