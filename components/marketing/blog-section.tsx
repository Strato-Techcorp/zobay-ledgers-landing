"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const POSTS = [
  { tag: "GST Compliance", title: "How to File GSTR-1 Without Mistakes", readTime: "5 min read", color: "from-[#f7e08a] to-[#e0b43a]", icon: "📑" },
  { tag: "Inventory", title: "FIFO vs Weighted Average Stock Valuation", readTime: "4 min read", color: "from-[#cfe3ff] to-[#6fa6ee]", icon: "📦" },
  { tag: "Cashflow", title: "5 Ways to Reduce Overdue Payments", readTime: "6 min read", color: "from-[#f1e4d6] to-[#cdb7a2]", icon: "💰" },
];

export default function BlogSection() {
  return (
    <section id="blog" className="w-full bg-white py-[84px]">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-[12px]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-[7px] rounded-full border border-[#D5DEEC] bg-white px-3 py-[5px] font-[--font-inter] text-[10px] text-[#2a2c33]">
              <span className="h-2 w-2 rounded-full bg-[#0F2B5E] block" />
              <span>Our Blog</span>
            </div>
            <h2 className="font-[--font-inter] text-[30px] font-medium leading-[1.15] tracking-[-0.03em] text-[#0F2B5E]">
              Insights to Help You Run a Smarter Business
            </h2>
          </div>
          <Link href="#blog" className="font-[--font-inter] text-xs font-semibold text-[#5B6B85] hover:text-[#0F2B5E] flex items-center gap-1 transition-colors">
            <span>Explore All Articles</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p, i) => (
            <div key={i} className="w-full min-w-0 rounded-[20px] bg-[#E6F0F4] border border-[#D5DEEC] overflow-hidden shadow-xs hover:border-[#1A8A9E] transition-all flex flex-col justify-between">
              <div className={`h-[176px] bg-gradient-to-br ${p.color} flex items-center justify-center text-[44px] shadow-inner`}>{p.icon}</div>
              <div className="p-[20px] space-y-[2px]">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-700 bg-white px-2 py-[0.5px] rounded-full border border-[#D5DEEC]">{p.tag}</span>
                  <span className="text-[#5B6B85]">{p.readTime}</span>
                </div>
                <h3 className="font-[--font-inter] text-[14px] font-bold text-[#0F2B5E] leading-snug">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-[40px] text-center">
          <Link href="#blog" className="inline-flex px-[24px] py-[10px] rounded-full bg-[#0F2B5E] text-white text-xs font-semibold hover:bg-[#0A1A33] transition-colors">Read All Blogs</Link>
        </div>
      </div>
    </section>
  );
}