"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";
import Link from "next/link";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function ContactView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero w" style={{ backgroundImage: 'url("/images/hero/hero-banner.jpg")' }}><span className="pill"><i></i>Contact</span><h1>We Would Love to Hear from You.</h1><p>Questions, feedback or support, our team replies quickly.</p><div className="cta"><a className="btn dk" href={appRoute("/register")}>Get Started Free</a><a className="btn lt" onClick={(e) => { e.preventDefault(); onNavigate("HelpCentre"); }}>Help Centre</a></div></section><section className="sec w"><div className="g2"><div className="g2" style={{"alignContent":"start"}}><div className="cd"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg></span><h3>Email</h3><p>support.ledgers@zobay.in</p></div><div className="cd"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg></span><h3>Phone</h3><p>+919845066216</p></div><div className="cd"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M4 9l1-5h14l1 5M4 9v11h16V9M10 20v-6h4v6"/></svg></span><h3>Office</h3><p>Zobay HQ, India</p></div><div className="cd"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#1A8A9E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8"/></svg></span><h3>Hours</h3><p>Mon – Sat, 9 AM – 6 PM IST</p></div></div><form className="form" data-k="contact" noValidate><label>Full name</label><input required type="text" placeholder="Your name" /><label>Email</label><input required type="email" placeholder="you@company.com" /><label>Message</label><textarea required placeholder="How can we help?"></textarea><button className="btn dk" type="submit">Send Message</button></form></div></section>
    </>
  );
}
