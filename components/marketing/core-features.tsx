"use client";

import { appRoute } from "@/lib/appUrl";
import { Wallet, Clock, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";

export default function CoreFeatures() {
  return (
    <section id="features" className="w-full bg-white py-[84px]">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-[10px]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-[7px] rounded-full border border-[#D5DEEC] bg-white px-3 py-[5px] font-[--font-inter] text-[10px] text-[#2a2c33]">
              <span className="h-2 w-2 rounded-full bg-[#0F2B5E] block" />
              <span>Core Features</span>
            </div>
            <h2 className="font-[--font-inter] text-[30px] font-medium leading-[1.15] tracking-[-0.03em] text-[#0F2B5E] max-w-[420px] leading-tight">
              Everything You Need to Run Your Business
            </h2>
          </div>
          <p className="font-[--font-inter] text-[12px] leading-[1.55] text-[#5B6B85] max-w-[360px] leading-relaxed">
            From billing to receivables, everything is connected in a streamlined dashboard in one place.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
          <div className="rounded-[20px] bg-[#E6F0F4] border border-[#D5DEEC] p-[22px] md:p-[32px] shadow-xs flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#E6F0F4] text-[#1A8A9E] flex items-center justify-center"><Wallet size={16} /></div>
              <h3 className="font-[--font-inter] text-[16px] font-bold text-[#0F2B5E]">Smart Digital Wallet</h3>
              <p className="font-[--font-inter] text-[12px] text-[#5B6B85] max-w-[380px]">Track incoming &amp; outgoing cash flows with detailed logs and instant bank reconciliation.</p>
            </div>
            <div className="mt-[8px] rounded-[16px] bg-white p-[20px] border border-[#D5DEEC] shadow-sm space-y-3">
              <div className="text-[10px] uppercase tracking-wider font-semibold text-[#5B6B85]">Total Available Balance</div>
              <div className="text-2xl font-extrabold text-[#0F2B5E] font-mono">$28,050<span className="text-xs text-[#5B6B85] font-normal">.00</span></div>
              <div className="w-full h-[5px] rounded-full bg-[#eceef3] overflow-hidden"><div className="h-full bg-[#0F2B5E] rounded-full w-[70%]" /></div>
              <div className="flex items-center justify-between text-[11px] pt-[1px]">
                <span className="text-[#5B6B85] font-medium">Reconciliation Status</span>
                <span className="text-[#1A8A9E] font-bold bg-[#E6F0F4] px-2 py-[0.5px] rounded-full">+12% this month</span>
              </div>
            </div>
          </div>
          <div className="rounded-[20px] bg-[#E6F0F4] border border-[#D5DEEC] p-[22px] md:p-[32px] shadow-xs flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#E6F0F4] text-[#1A8A9E] flex items-center justify-center"><Clock size={16} /></div>
              <h3 className="font-[--font-inter] text-[18px] font-bold text-[#0F2B5E]">Pending Invoices &amp; Collections</h3>
              <p className="font-[--font-inter] text-[12px] text-[#5B6B85]">Track unpaid invoices, send automated reminders, and accelerate collections.</p>
              <div className="mt-[8px] flex items-center gap-2 text-xs text-[#5B6B85]"><CheckCircle size={14} className="text-[#1A8A9E] shrink-0" /><span>42 invoices awaiting payment</span></div>
              <div className="mt-[8px] flex items-center gap-2 text-xs text-[#5B6B85]"><CheckCircle size={14} className="text-[#1A8A9E] shrink-0" /><span>$12,400 overdue this month</span></div>
            </div>
            <div className="mt-[8px] rounded-[16px] bg-white p-[20px] border border-[#D5DEEC] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div><span className="text-[10px] text-[#5B6B85] font-semibold uppercase tracking-wider">Net Monthly Revenue</span><div className="text-xl font-bold font-mono text-[#0F2B5E] mt-[0.5px]">₹1,62,700</div></div>
                <span className="text-[11px] font-bold text-[#1A8A9E] bg-[#E6F0F4] px-2 py-[0.5px] rounded-full">+18.4%</span>
              </div>
              <div className="flex items-end gap-2 h-[96px] pt-[4px]">
                {[35, 50, 45, 65, 80, 55, 95, 70, 85].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div className={`w-full rounded-t-sm transition-all ${i === 6 ? "bg-[#1A8A9E]" : "bg-[#1A8A9E]/80"}`} style={{ height: `${h}%` }} />
                    <span className="text-[8px] text-[#5B6B85]">W{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[20px] bg-[#E6F0F4] border border-[#D5DEEC] p-[22px] md:p-[32px] shadow-xs flex flex-col md:flex-row items-center justify-between gap-[32px]">
            <div className="space-y-4 max-w-[280px]">
              <div className="w-8 h-8 rounded-lg bg-[#E6F0F4] text-[#1A8A9E] flex items-center justify-center"><TrendingUp size={16} /></div>
              <div className="space-y-1">
                <h3 className="font-[--font-inter] text-[18px] font-bold text-[#0F2B5E]">Real-Time Cash Analytics</h3>
                <p className="font-[--font-inter] text-[12px] text-[#5B6B85]">Instant financial visibility with auto-computed GST summaries and audit-ready tax reports.</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#5B6B85]"><CheckCircle size={14} className="text-[#1A8A9E] shrink-0" /><span>Live profit &amp; loss tracker across all branches</span></div>
                <div className="flex items-center gap-2 text-xs text-[#5B6B85]"><CheckCircle size={14} className="text-[#1A8A9E] shrink-0" /><span>Automated GSTR-1, GSTR-3B tax compliance files</span></div>
                <div className="flex items-center gap-2 text-xs text-[#5B6B85]"><CheckCircle size={14} className="text-[#1A8A9E] shrink-0" /><span>Multi-account bank &amp; UPI reconciliation</span></div>
              </div>
              <div className="pt-[2px]"><a href={appRoute("/register")} className="inline-flex items-center gap-2 px-[20px] py-[10px] rounded-full bg-[#0F2B5E] text-white text-xs font-semibold hover:bg-[#0A1A33] transition-colors">Explore Analytics<ArrowRight size={13} /></a></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}