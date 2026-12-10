"use client";

import Link from "next/link";
import { appRoute } from "@/lib/appUrl";
import {
  Bell,
  Eye,
  QrCode,
  Send,
  ArrowUpRight,
  Grid2X2,
  CreditCard,
  ChevronRight,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-[46px] pb-[10px] text-center">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0">
        <div className="inline-flex items-center justify-center mb-[18px]">
          <div className="inline-flex items-center gap-[7px] rounded-full border border-[#D5DEEC] bg-white px-3 py-[5px] font-[--font-inter] text-[10px] text-[#2a2c33]">
            <span className="h-2 w-2 rounded-full bg-[#0F2B5E] block" />
            <span>Zobay Ledgers — Secure · Fast · No Hidden Fees</span>
          </div>
        </div>
        <h1 className="mx-auto max-w-[600px] font-[--font-inter] text-[44px] font-medium leading-[1.1] tracking-[-0.035em] text-[#0F2B5E] mb-0">
          Create invoices in seconds, not hours.
        </h1>
        <p className="mx-auto max-w-[430px] font-[--font-inter] text-[12px] leading-[1.55] text-[#5B6B85] mt-[16px] mb-[22px]">
          Billing, GST and accounts for your business in one place. Log in with your mobile number, no password needed.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-[10px] mb-[34px]">
          <a href={appRoute("/register")} className="inline-flex items-center gap-[8px] rounded-[99px] bg-[linear-gradient(135deg,#0F2B5E_0%,#155E75_55%,#1A8A9E_100%)] px-[20px] py-[11px] font-[--font-inter] text-[12px] font-medium text-white shadow-[0_8px_20px_rgba(49,85,217,0.22)] hover:bg-[linear-gradient(135deg,#0A1A33_0%,#0F2B5E_55%,#147283_100%)] hover:shadow-[0_10px_24px_rgba(49,85,217,0.30)] transition-all">
            Get Started Free
          </a>
          <Link href="#product" className="inline-flex items-center gap-[8px] rounded-[99px] bg-[linear-gradient(135deg,#E7624F_0%,#F28A73_100%)] px-[20px] py-[11px] font-[--font-inter] text-[12px] font-medium text-white shadow-[0_8px_20px_rgba(231,98,79,0.22)] hover:opacity-95 transition-all">
            See How It Works
          </Link>
        </div>
      </div>
      {/* ── HERO VISUAL CARDS SECTION (Figma: EXACT 1,100px Width: 352px + 22px Gap + 726px = 1100px) ── */}
      <div className="mx-auto mt-[34px] w-full max-w-[1100px] px-4 lg:px-0">
        <div className="flex flex-col lg:flex-row gap-[22px] items-center justify-between w-full">
          
          {/* ── LEFT CARD (Figma: 352px x 400px, Radius 20px, Gradient #4699CD to #C0D0DF) ── */}
          <div className="relative w-full lg:w-[352px] h-[400px] shrink-0 rounded-[20px] bg-gradient-to-b from-[#4699CD] to-[#C0D0DF] overflow-hidden shadow-xs">
            {/* Cutout Man holding iPhone */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero/man-holding-phone.png"
              alt="Business Owner using Zobay Ledgers"
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-[345px] h-[375px] object-contain object-top pointer-events-none select-none z-10"
            />

            {/* Frame 2147239322: Floating Transaction Cards (Top 238px, Left 12px, Width 328px, Gap 10px) */}
            <div className="absolute bottom-[16px] left-[12px] right-[12px] flex flex-col gap-[10px] z-20">
              {/* Card 1: Sharma Traders */}
              <div className="w-full h-[68px] rounded-[16px] bg-white px-3 py-2.5 shadow-[0_10px_30px_rgba(30,50,100,0.12)] flex items-center justify-between border border-white/60 backdrop-blur-xs">
                <div className="flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/hero/sharma-traders-avatar.png"
                    alt="Sharma Traders"
                    className="w-10 h-10 rounded-[10px] object-cover shrink-0"
                  />
                  <div>
                    <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[13px] font-bold text-[#0F2B5E] leading-tight">
                      Sharma Traders
                    </div>
                    <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[10px] font-normal text-[#8E95A2] mt-0.5">
                      10:00 AM
                    </div>
                  </div>
                </div>
                <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[13px] font-bold text-[#0F2B5E] font-mono">
                  +$400.00
                </div>
              </div>

              {/* Card 2: Sharma Traders */}
              <div className="w-full h-[68px] rounded-[16px] bg-white px-3 py-2.5 shadow-[0_10px_30px_rgba(30,50,100,0.12)] flex items-center justify-between border border-white/60 backdrop-blur-xs">
                <div className="flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/hero/sharma-traders-avatar.png"
                    alt="Sharma Traders"
                    className="w-10 h-10 rounded-[10px] object-cover shrink-0"
                  />
                  <div>
                    <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[13px] font-bold text-[#0F2B5E] leading-tight">
                      Sharma Traders
                    </div>
                    <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[10px] font-normal text-[#8E95A2] mt-0.5">
                      10:00 AM
                    </div>
                  </div>
                </div>
                <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[13px] font-bold text-[#0F2B5E] font-mono">
                  +$400.00
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT CARD (Figma: 726px x 400px, Radius 20px, Gradient #4699CD to #EAF3FF) ── */}
          <div className="relative w-full lg:w-[726px] h-[400px] shrink-0 rounded-[20px] bg-gradient-to-b from-[#4699CD] to-[#EAF3FF] overflow-hidden shadow-xs flex items-end justify-center px-6">
            
            {/* Floating Monthly Spending Limit Card Asset (Exact baked-in shadow, no CSS box shadow) */}
            <div className="absolute left-6 md:left-[90px] bottom-[115px] z-30 transition-transform hover:-translate-y-0.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/monthly-spending-limit.png"
                alt="Monthly Spending Limit"
                className="w-[226px] h-[68px] object-contain pointer-events-none select-none"
              />
            </div>

            {/* Floating Right Avatar Badges (Frame 2147239318: Width 90px, Height 60px, Radius 15px, Border 1px White) */}
            <div className="absolute right-6 md:right-10 top-[75px] flex flex-col gap-[14px] z-20 hidden sm:flex">
              {/* Top Badge: Denim avatar */}
              <div className="w-[90px] h-[60px] rounded-[15px] border border-white bg-white/10 backdrop-blur-md flex items-center justify-center p-[10px_15px] shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero/avatar-denim.png"
                  alt="Verified User"
                  className="w-[44px] h-[44px] rounded-full object-cover shadow-xs border border-white/50"
                />
              </div>

              {/* Bottom Badge: Cap avatar */}
              <div className="w-[90px] h-[60px] rounded-[15px] border border-white bg-white/10 backdrop-blur-md flex items-center justify-center p-[10px_15px] shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero/avatar-cap.png"
                  alt="User"
                  className="w-[44px] h-[44px] rounded-full object-cover shadow-xs border border-white/50"
                />
              </div>
            </div>

            {/* Central iPhone Mockup (Figma: iPhone 16 Plus, Width 298px, Height 320px) */}
            <div className="relative z-10 w-[298px] h-[330px] rounded-t-[34px] bg-[#0F2B5E] p-2.5 pb-0 shadow-[0_20px_50px_rgba(0,0,0,0.25)] border-t-[3px] border-x-[3px] border-[#22242A]">
              {/* Speaker Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-3.5 bg-black rounded-full z-30 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
              </div>

              {/* Phone Screen Canvas */}
              <div className="relative w-full h-full rounded-t-[26px] bg-white overflow-hidden p-3.5 pt-5 text-left flex flex-col justify-between">
                {/* App Topbar */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <div className="flex items-center gap-1.5">
                      {/* Small avatar */}
                      <div className="w-5 h-5 rounded-full bg-slate-800 text-white text-[9px] font-bold flex items-center justify-center">
                        Z
                      </div>
                      <span className="font-bold text-[11px] text-slate-900 tracking-tight">
                        Zobay Ledgers
                      </span>
                    </div>
                    <div className="text-slate-400">
                      <Bell size={13} />
                    </div>
                  </div>

                  {/* Balance Block */}
                  <div>
                    <div className="flex items-center gap-1 text-[9px] text-slate-400 font-medium">
                      <span>Total Balance</span>
                      <Eye size={10} className="text-slate-400" />
                      <span className="ml-auto text-[9px] text-slate-500">Today ▾</span>
                    </div>
                    <div className="text-[20px] font-extrabold text-slate-900 font-mono tracking-tight mt-0.5">
                      ₹2,48,500
                    </div>
                  </div>

                  {/* 4 Quick Actions (Scan, Send, Pay, More) */}
                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-800 shadow-2xs">
                        <QrCode size={12} />
                      </div>
                      <span className="text-[9px] font-medium text-slate-600">Scan</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-800 shadow-2xs">
                        <Send size={12} />
                      </div>
                      <span className="text-[9px] font-medium text-slate-600">Send</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-800 shadow-2xs">
                        <ArrowUpRight size={12} />
                      </div>
                      <span className="text-[9px] font-medium text-slate-600">Pay</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-800 shadow-2xs">
                        <Grid2X2 size={12} />
                      </div>
                      <span className="text-[9px] font-medium text-slate-600">More</span>
                    </div>
                  </div>
                </div>

                {/* Outcome & Connect Card Footer */}
                <div className="space-y-2 pb-1">
                  <div className="flex items-center justify-between text-[10px] px-1 text-slate-500">
                    <span>Outcome</span>
                    <span className="font-bold text-slate-900 font-mono">₹2,48,500</span>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-[#0F2B5E] text-white flex items-center justify-center">
                        <CreditCard size={12} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-800 leading-none">
                          Connect Your Card
                        </div>
                        <div className="text-[8px] text-slate-400 mt-0.5">
                          Your way to pay with TapCash
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={12} className="text-slate-400" />
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}