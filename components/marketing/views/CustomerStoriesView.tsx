"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";
import Link from "next/link";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function CustomerStoriesView({ onNavigate }: ViewProps) {
  return (
    <>
      <section className="hero w" style={{ backgroundImage: 'url("/images/hero/hero-office.jpg")' }}><span className="pill"><i></i>Customer Stories</span><h1>Real Results from Real Businesses.</h1><p>See how owners and accountants simplify billing with Zobay Ledgers. Stories are sample content.</p><div className="cta"><a className="btn dk" href={appRoute("/register")}>Get Started Free</a><a className="btn lt" onClick={(e) => { e.preventDefault(); onNavigate("BookDemo"); }}>Book a Demo</a></div></section><section className="sec w"><div className="tm"><div className="ph a"><img src="/images/people/rakesh-sharma.jpg" alt="Customer Story" /><div className="img-overlay" /></div><div className="q"><blockquote>“Zobay Ledgers made my GST billing painless. What took hours now takes minutes.”</blockquote><div className="by"><b>Rakesh Sharma</b> · Owner, Sharma Traders</div></div></div><div className="g3" style={{"marginTop":14}}><div className="cd h"><div style={{"minHeight":150,"borderRadius":14}} className="ph b"><img src="/images/people/meera-iyer.jpg" alt="Customer Story" /><div className="img-overlay" /></div><span className="chip">3× faster billing</span><h3 style={{"fontSize":15}}>Kapoor & Sons</h3><p>Quotations to invoices in one click helped us close orders faster.</p></div><div className="cd h"><div style={{"minHeight":150,"borderRadius":14}} className="ph d"><img src="/images/people/arjun-patel.jpg" alt="Customer Story" /><div className="img-overlay" /></div><span className="chip">0 stock-outs</span><h3 style={{"fontSize":15}}>Iyer Textiles</h3><p>We know our stock every morning without counting.</p></div><div className="cd h"><div style={{"minHeight":150,"borderRadius":14}} className="ph c"><img src="/images/people/rakesh-sharma.jpg" alt="Customer Story" /><div className="img-overlay" /></div><span className="chip">10 hrs saved weekly</span><h3 style={{"fontSize":15}}>Arjun Patel, CA</h3><p>Clean books every month for all my clients.</p></div></div></section><section className="sec w"><div className="g3"><div className="cd"><div className="price" style={{"margin":"0"}}>10 hrs</div><p>saved every week on billing</p></div><div className="cd"><div className="price" style={{"margin":"0"}}>3×</div><p>faster invoice creation</p></div><div className="cd"><div className="price" style={{"margin":"0"}}>0</div><p>missed GST deadlines</p></div></div></section><section className="sec w"><div className="cb"><h2>Ready to simplify your billing?</h2><p>Start your free 14-day trial. No credit card required.</p><div className="cta"><a className="btn dk" href={appRoute("/register")}>Get Started Free</a><a className="btn wh" onClick={(e) => { e.preventDefault(); onNavigate("BookDemo"); }}>Book a Demo</a></div></div></section>
    </>
  );
}
