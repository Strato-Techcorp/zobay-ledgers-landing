"use client";

import React from "react";
import { appRoute } from "@/lib/appUrl";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ViewProps {
  onNavigate: (page: string) => void;
}

export default function BlogView({ onNavigate }: ViewProps) {
  const posts = [
    { cat: "GST", ph: "a", img: "/images/people/blog-gst.jpg", meta: "GST · 5 min read", title: "GST Invoicing Basics Every Shop Owner Should Know" },
    { cat: "Accounting", ph: "b", img: "/images/people/blog-cashflow.jpg", meta: "Accounting · 4 min read", title: "7 Simple Ways to Take Control of Your Cash Flow" },
    { cat: "Inventory", ph: "c", img: "/images/people/blog-inventory.jpg", meta: "Inventory · 6 min read", title: "How to Stop Running Out of Your Best-Selling Items" },
    { cat: "Productivity", ph: "d", img: "/images/people/blog-gst.jpg", meta: "Productivity · 3 min read", title: "Create a Professional Invoice in Under a Minute" },
    { cat: "GST", ph: "e", img: "/images/people/blog-cashflow.jpg", meta: "GST · 5 min read", title: "E-way Bills Explained in Plain Language" },
    { cat: "Accounting", ph: "a", img: "/images/people/blog-inventory.jpg", meta: "Accounting · 4 min read", title: "Moving from Paper Registers to Digital Books" },
    { cat: "Productivity", ph: "b", img: "/images/people/blog-gst.jpg", meta: "Productivity · 4 min read", title: "Quotation to Invoice: A Faster Way to Close Sales" },
    { cat: "Inventory", ph: "c", img: "/images/people/blog-cashflow.jpg", meta: "Inventory · 5 min read", title: "Reading Your Stock Report Without Being an Accountant" },
    { cat: "GST", ph: "d", img: "/images/people/blog-inventory.jpg", meta: "GST · 6 min read", title: "Input Tax Credit: Common Mistakes and How to Avoid Them" },
  ];

  return (
    <>
      <section className="hero w" style={{ backgroundImage: 'url("/images/hero/hero-accounting-desk.jpg")' }}>
        <span className="pill"><i></i>News &amp; Blogs</span>
        <h1>Insights for Smarter Business Decisions.</h1>
        <p>Guides on GST, accounting, inventory and growing your business.</p>
        <div className="cta">
          <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
          <a className="btn lt" onClick={(e) => { e.preventDefault(); onNavigate("BookDemo"); }}>Book a Demo</a>
        </div>
      </section>
      <section className="sec w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="tg" id="blogf">
          <div>
            <button type="button" className="on" data-f="All">All</button>
            <button type="button" className="" data-f="GST">GST</button>
            <button type="button" className="" data-f="Accounting">Accounting</button>
            <button type="button" className="" data-f="Inventory">Inventory</button>
            <button type="button" className="" data-f="Productivity">Productivity</button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 bl">
          {posts.map((post) => (
            <a key={post.title} href="#" data-modal data-cat={post.cat} className="group w-full min-w-0 block">
              <div className="w-full overflow-hidden rounded-2xl mb-3 bg-[#E8EEF7]">
                <img
                  src={post.img}
                  alt="Blog Article"
                  className="w-full aspect-[16/10] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="px-2 break-words">
                <small className="block">{post.meta}</small>
                <h3>{post.title}</h3>
                <em className="inline-flex items-center gap-1 whitespace-nowrap">
                  Read More <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                </em>
              </div>
              <div className="art" hidden>
                <p>Learn how top businesses manage tax compliance, prevent cash flow crunches, and automate invoicing workflows with Zobay Ledgers.</p>
                <p>Zobay Ledgers helps small and mid-size businesses keep billing, GST, stock and accounts simple.</p>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="sec w">
        <div className="cb">
          <h2>Ready to simplify your billing?</h2>
          <p>Start your free 14-day trial. No credit card required.</p>
          <div className="cta">
            <a className="btn dk" href={appRoute("/register")}>Get Started Free</a>
            <a className="btn wh" onClick={(e) => { e.preventDefault(); onNavigate("BookDemo"); }}>Book a Demo</a>
          </div>
        </div>
      </section>
    </>
  );
}
