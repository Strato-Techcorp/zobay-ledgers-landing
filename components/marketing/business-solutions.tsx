"use client";

import { useState, useEffect } from "react";
import { Receipt, Boxes, FileSpreadsheet, Users, ChevronRight } from "lucide-react";

const SOLUTIONS = [
  { id: "invoicing", title: "Invoicing & Quotations", desc: "Create GST-compliant invoices in under 10 seconds.", icon: Receipt, stats: "2.4M+ Invoices Created" },
  { id: "inventory", title: "Stock & Inventory Control", desc: "Real-time stock valuation, low stock alerts, replenishment.", icon: Boxes, stats: "99.8% Stock Accuracy" },
  { id: "gst", title: "Direct GST & Tax Reports", desc: "Generate GSTR-1, GSTR-3B and e-Way bills for GST portal.", icon: FileSpreadsheet, stats: "100% Tax Compliant" },
  { id: "staff", title: "Multi-User Staff Access", desc: "Assign roles with granular permissions.", icon: Users, stats: "Granular RBAC Security" },
];

export default function BusinessSolutions() {
  const [activeTab, setActiveTab] = useState("invoicing");
  const selected = SOLUTIONS.find((s) => s.id === activeTab) || SOLUTIONS[0];

  // Auto-rotate every 4 seconds, restart on user click
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => {
        const currIdx = SOLUTIONS.findIndex((s) => s.id === prev);
        const nextIdx = (currIdx + 1) % SOLUTIONS.length;
        return SOLUTIONS[nextIdx].id;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [activeTab]);

  return (
    <section id="solutions" className="w-full bg-white py-[84px]">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-[12px]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-[7px] rounded-full border border-[#D5DEEC] bg-white px-3 py-[5px] font-[--font-inter] text-[10px] text-[#2a2c33]">
              <span className="h-2 w-2 rounded-full bg-[#0F2B5E] block" />
              <span>Solutions</span>
            </div>
            <h2 className="font-[--font-inter] text-[30px] font-medium leading-[1.15] tracking-[-0.03em] text-[#0F2B5E]">
              Business Solutions for Every Need
            </h2>
          </div>
          <p className="font-[--font-inter] text-[12px] leading-[1.55] text-[#5B6B85] max-w-[360px] leading-relaxed">
            Whether you run a retail shop, wholesale agency, or service firm, we&apos;ve got you covered.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-center">
          <div className="lg:col-span-5 space-y-3">
            {SOLUTIONS.map((s) => {
              const Icon = s.icon;
              const isActive = activeTab === s.id;
              return (
                <button key={s.id} type="button" onClick={() => setActiveTab(s.id)} className={`w-full text-left p-[20px] rounded-[16px] transition-all cursor-pointer flex items-center justify-between border ${isActive ? "bg-[#0F2B5E] text-white border-[#0F2B5E] shadow-md" : "bg-[#E6F0F4] text-slate-800 border-[#D5DEEC] hover:bg-[#D5DEEC]"}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-white/15 text-white" : "bg-white text-[#5B6B85] shadow-xs"}`}><Icon size={16} /></div>
                    <div>
                      <div className="font-[--font-inter] text-[13px] font-bold">{s.title}</div>
                      <div className={`font-[--font-inter] text-[11px] mt-[0.5px] max-w-[260px] ${isActive ? "text-slate-300" : "text-[#5B6B85]"}`}>{s.desc}</div>
                    </div>
                  </div>
                  <ChevronRight size={16} className={`transition-transform shrink-0 ${isActive ? "text-white translate-x-1" : "text-[#5B6B85]"}`} />
                </button>
              );
            })}
          </div>
          <div className="lg:col-span-7">
            <div className="relative rounded-[24px] bg-gradient-to-br from-[#0F2B5E] to-[#0A1A33] p-[32px] text-white overflow-hidden min-h-[380px] flex flex-col justify-between shadow-xl">
              <div className="relative z-10 space-y-3">
                <span className="inline-block px-3 py-[1px] rounded-full text-[11px] font-semibold bg-white/10 backdrop-blur-md border border-white/20">{selected.stats}</span>
                <h3 className="text-[30px] md:text-[36px] font-bold tracking-tight">{selected.title}</h3>
                <p className="text-sm text-[#5B6B85] max-w-[330px] leading-relaxed">{selected.desc}</p>
              </div>
              <div className="relative z-10 pt-[32px] flex items-center justify-between border-t border-white/15">
                <div><div className="text-3xl font-extrabold font-mono tracking-tight text-white">1M+</div><div className="text-[10px] text-[#5B6B85]">Transactions processed seamlessly</div></div>
                <div className="flex -space-x-2"><div className="w-8 h-8 rounded-full bg-[#1A8A9E] border-2 border-[#0F2B5E] flex items-center justify-center text-[10px] font-bold">RS</div><div className="w-8 h-8 rounded-full bg-[#1A8A9E] border-2 border-[#0F2B5E] flex items-center justify-center text-[10px] font-bold">VP</div><div className="w-8 h-8 rounded-full bg-[#d97706] border-2 border-[#0F2B5E] flex items-center justify-center text-[10px] font-bold">AG</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}