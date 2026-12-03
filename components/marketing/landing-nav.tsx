"use client";

import Link from "next/link";
import React from "react";
import { appRoute } from "@/lib/appUrl";
import { useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";

const PRODUCT_MEGA = [
  { id: "overview", title: "Overview", desc: "One platform for your whole business", href: "/Product", g: "ov" },
  { id: "invoicing", title: "Invoicing & Quotations", desc: "Create, send and track sales documents", href: "/Invoicing", g: "inv" },
  { id: "gst", title: "GST & Compliance", desc: "Tax-ready invoices, ITC and e-way bills", href: "/GST", g: "gst" },
  { id: "purchases", title: "Purchases & Payments", desc: "RFQs, purchase orders and supplier bills", href: "/Purchases", g: "buy" },
  { id: "inventory", title: "Inventory", desc: "Live stock, units and low-stock alerts", href: "/Inventory", g: "stock" },
  { id: "features", title: "See all features", desc: "Explore every module", href: "/Features", g: "all" },
];

const SOLUTIONS_MEGA = [
  { id: "retail", title: "Retail", desc: "Fast counter billing and live stock", href: "/Retail" },
  { id: "wholesale", title: "Wholesale & Distribution", desc: "B2B bulk ordering and delivery", href: "/Wholesale" },
  { id: "manufacturing", title: "Manufacturing", desc: "Production planning and BOM", href: "/Manufacturing" },
  { id: "services", title: "Services", desc: "Service billing and project tracking", href: "/Services" },
  { id: "businessOwners", title: "Business Owners", desc: "GST-ready accounting for SMBs", href: "/BusinessOwners" },
];

const MEGA_GRAPHICS = {
  ov: (
    <div className="flex items-center gap-2 p-3 bg-[#f1e4d6]/30 rounded-[16px]">
      <span className="w-8 h-8 rounded-full bg-[#cdb7a2] flex items-center justify-center text-xs font-bold">S</span>
      <div>
        <div className="text-xs font-bold text-[#0A2645]">Zobay Ledgers</div>
        <div className="text-[10px] text-[#5B6B85]">Today · ₹2,48,500</div>
      </div>
    </div>
  ),
  inv: (
    <div className="flex items-center gap-2 p-3 bg-[#cfe3ff]/30 rounded-[16px]">
      <span className="w-8 h-8 rounded-full bg-[#6fa6ee] flex items-center justify-center text-xs font-bold">I</span>
      <div>
        <div className="text-xs font-bold text-[#0A2645]">Invoice #INV-1042</div>
        <div className="text-[10px] text-[#5B6B85]">Total ₹24,080 · Paid</div>
      </div>
    </div>
  ),
  gst: (
    <div className="flex items-center gap-2 p-3 bg-[#f7e08a]/30 rounded-[16px]">
      <span className="w-8 h-8 rounded-full bg-[#e0b43a] flex items-center justify-center text-xs font-bold">G</span>
      <div>
        <div className="text-xs font-bold text-[#0A2645]">GST Summary</div>
        <div className="text-[10px] text-[#5B6B85]">₹16,800 payable</div>
      </div>
    </div>
  ),
  buy: (
    <div className="flex items-center gap-2 p-3 bg-[#dfe9d8]/30 rounded-[16px]">
      <span className="w-8 h-8 rounded-full bg-[#9db88e] flex items-center justify-center text-xs font-bold">P</span>
      <div>
        <div className="text-xs font-bold text-[#0A2645]">Purchase Orders</div>
        <div className="text-[10px] text-[#5B6B85]">3 pending · 1 overdue</div>
      </div>
    </div>
  ),
  stock: (
    <div className="flex items-center gap-2 p-3 bg-[#D5DEEC]/30 rounded-[16px]">
      <span className="w-8 h-8 rounded-full bg-[#b9bac6] flex items-center justify-center text-xs font-bold">X</span>
      <div>
        <div className="text-xs font-bold text-[#0A2645]">Stock Levels</div>
        <div className="text-[10px] text-[#5B6B85]">148 shirts · 62 jeans</div>
      </div>
    </div>
  ),
  all: (
    <div className="flex items-center gap-2 p-3 bg-[#E8EEF7] rounded-[16px]">
      <span className="w-8 h-8 rounded-full bg-[#0A2645] flex items-center justify-center text-xs font-bold text-white">Z</span>
      <div>
        <div className="text-xs font-bold text-[#0A2645]">All Features</div>
        <div className="text-[10px] text-[#5B6B85]">Sales · Purchase · Stock · GST</div>
      </div>
    </div>
  ),
};

export default function LandingNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#D5DEEC] bg-white/86 backdrop-blur-[14px] transition-colors">
      <div className="mx-auto h-[76px] w-full max-w-[1120px] items-center justify-between px-4 lg:px-0">
        <Link href="/" className="inline-flex items-center gap-2 group cursor-pointer shrink-0">
          <div className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-[#0A2645] text-white font-bold text-xs">Z</div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-[--font-inter] text-[16px] font-semibold leading-[24px] tracking-[-0.02em] text-[#0A2645]">Zobay Ledgers</span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-[30px] h-full">
          <MegaNavItem label="Product" href="/Product" items={PRODUCT_MEGA} graphics={MEGA_GRAPHICS} defaultKey="ov" />
          <MegaNavItem label="Solutions" href="/Solutions" items={SOLUTIONS_MEGA} graphics={null} defaultKey={null} />
          <Link href="#pricing" className="font-[--font-inter] text-[12.5px] font-normal text-[#0A2645] hover:text-[#0A2645] transition-colors relative">Pricing</Link>
          <Link href="#resources" className="font-[--font-inter] text-[12.5px] font-normal text-[#0A2645] hover:text-[#0A2645] transition-colors relative">Resources</Link>
          <Link href="/About" className="font-[--font-inter] text-[12.5px] font-normal text-[#0A2645] hover:text-[#0A2645] transition-colors relative">About</Link>
        </nav>
        <div className="hidden md:flex items-center gap-[18px] shrink-0">
          <a href={appRoute("/login")} className="font-[--font-inter] text-[12px] font-medium text-[#0A2645] hover:text-[#0A2645] transition-colors">Login</a>
          <a href={appRoute("/register")} className="inline-flex items-center gap-2 rounded-[99px] bg-[#0A2645] px-5 py-[11px] font-[--font-inter] text-[12px] font-medium text-white shadow-xs hover:bg-[#12365E] transition-colors">Get Started</a>
        </div>
        <button onClick={() => setOpen(!open)} className="p-2 text-[#0A2645] hover:bg-[#E8EEF7] rounded-full md:hidden cursor-pointer" aria-label="Toggle navigation menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-[#D5DEEC] bg-white/95 backdrop-blur-md px-6 py-5 md:hidden animate-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-3.5">
            <Link href="#product" className="text-sm font-medium text-[#0A2645]" onClick={() => setOpen(false)}>Product</Link>
            <Link href="#solutions" className="text-sm font-medium text-[#0A2645]" onClick={() => setOpen(false)}>Solutions</Link>
            <Link href="#pricing" className="text-sm font-medium text-[#0A2645]" onClick={() => setOpen(false)}>Pricing</Link>
            <Link href="#resources" className="text-sm font-medium text-[#0A2645]" onClick={() => setOpen(false)}>Resources</Link>
            <Link href="/About" className="text-sm font-medium text-[#0A2645]" onClick={() => setOpen(false)}>About</Link>
            <div className="flex flex-col gap-2.5 border-t border-[#D5DEEC] pt-4 mt-2">
              <a href={appRoute("/login")} className="text-center py-2 text-sm font-medium text-[#0A2645] hover:bg-[#E8EEF7] rounded-lg" onClick={() => setOpen(false)}>Login</a>
              <a href={appRoute("/register")} className="inline-flex h-9 items-center justify-center rounded-[89px] bg-[#0A2645] px-4 text-xs font-semibold text-white shadow-xs" onClick={() => setOpen(false)}>Get Started</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function MegaNavItem({ label, href, items, graphics, defaultKey }: {
  label: string;
  href: string;
  items: { id: string; title: string; desc: string; href: string; g?: string }[];
  graphics: Record<string, React.ReactElement> | null;
  defaultKey: string | null;
}) {
  const [isOpen, setIsOpen] = useState<boolean>(defaultKey ? true : false);
  const [activeKey, setActiveKey] = useState<string>(defaultKey || "");
  return (
    <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <Link href={href} className="font-[--font-inter] text-[12.5px] font-normal text-[#0A2645] hover:text-[#0A2645] transition-colors relative flex items-center">
        {label}
        {items.length > 0 && <ChevronRight size={14} className="ml-1 text-[#5B6B85]" strokeWidth={2} />}
      </Link>
      {items.length > 0 && (
        <div className={`absolute top-full left-0 right-0 mt-[10px] bg-white border border-[#D5DEEC] border-t-0 rounded-[22px] p-2 shadow-[0_28px_64px_rgba(10,38,69,0.12)] opacity-0 invisible translate-y-[8px] transition-all duration-250 z-10 ${isOpen ? "opacity-100 visible translate-y-0" : ""}`}>
          <div className="grid grid-cols-2 gap-[10px]">
            <div className="flex flex-col gap-[2px] p-[4px]">
              {items.map((item) => (
                <Link key={item.id} href={item.href} onClick={() => { setActiveKey(item.id); setIsOpen(false); }} className={`flex items-center gap-3 px-[14px] py-[10px] rounded-[14px] transition-colors ${activeKey === item.id ? "bg-[#E8EEF7]" : "hover:bg-[#E8EEF7]"}`}>
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#E8EEF7] text-[#0E9F78]"><ChevronRight size={16} strokeWidth={1.7} /></span>
                  <div>
                    <div className="font-[--font-inter] text-[13px] font-semibold leading-[1.35] text-[#0A2645]">{item.title}</div>
                    <div className="font-[--font-inter] text-[11px] text-[#5B6B85] leading-[1.35] mt-[1px]">{item.desc}</div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="relative min-h-[340px] rounded-[18px] overflow-hidden bg-[#E8EEF7]">
              {graphics && activeKey && graphics[activeKey] && <div className={`absolute inset-0 ${activeKey === defaultKey ? "opacity-100 transform-none" : "opacity-0 transform scale-[0.985]"} transition-all duration-350 pointer-events-none`}><div className="h-full">{graphics[activeKey]}</div></div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


