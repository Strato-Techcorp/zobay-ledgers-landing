"use client";

import Link from "next/link";
import { appRoute } from "@/lib/appUrl";

export default function FinalCTA() {
  return (
    <footer className="w-full bg-white pb-[12px] pt-[6px]">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0">
        <div className="rounded-[28px] bg-[#0A2645] text-white p-[32px] md:p-[56px] space-y-[48px] shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-[32px] pb-[40px] border-b border-white/10">
            <div className="space-y-4 max-w-[320px]">
              <h2 className="font-[--font-inter] text-[34px] font-medium leading-[1.15] tracking-[-0.03em] text-white">Start Billing Smarter Today.</h2>
              <p className="font-[--font-inter] text-xs text-[#5B6B85]">Join 50,000+ businesses saving hours every week on GST billing, stock, and collections.</p>
              <div className="flex items-center gap-[10px] max-w-[360px] rounded-[99px] bg-white/10 p-[1px] border border-white/15 backdrop-blur-md">
                <input type="email" placeholder="Enter your email" className="w-full bg-transparent px-[14px] text-[12px] text-white placeholder:text-[#5B6B85] focus:outline-none" />
                <a href={appRoute("/register")} className="px-[16px] py-[8px] rounded-full bg-white text-[#0A2645] text-[10px] font-semibold hover:bg-[#D5DEEC] transition-colors shrink-0">Get Started</a>
              </div>
            </div>
            <div className="space-y-2 text-xs text-[#5B6B85]">
              <div className="font-bold text-white">Headquarters</div>
              <p>Indiranagar, Bengaluru, Karnataka 560038</p>
              <p className="pt-2">support@zobay.ai</p>
              <p>+91 (080) 4123-4567</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[32px] text-xs">
            <div className="space-y-3">
              <span className="font-bold text-white uppercase tracking-wider text-[11px]">Product</span>
              <ul className="space-y-2 text-[#5B6B85]"><li><Link href="#product" className="hover:text-white transition-colors">GST Invoicing</Link></li><li><Link href="#product" className="hover:text-white transition-colors">Stock Inventory</Link></li><li><Link href="#product" className="hover:text-white transition-colors">e-Way Bill &amp; e-Invoice</Link></li><li><Link href="#product" className="hover:text-white transition-colors">Payment Reminders</Link></li></ul>
            </div>
            <div className="space-y-3">
              <span className="font-bold text-white uppercase tracking-wider text-[11px]">Solutions</span>
              <ul className="space-y-2 text-[#5B6B85]"><li><Link href="#solutions" className="hover:text-white transition-colors">Retail Shops</Link></li><li><Link href="#solutions" className="hover:text-white transition-colors">B2B Wholesalers</Link></li><li><Link href="#solutions" className="hover:text-white transition-colors">Service Providers</Link></li><li><Link href="#solutions" className="hover:text-white transition-colors">Multi-Store Chains</Link></li></ul>
            </div>
            <div className="space-y-3">
              <span className="font-bold text-white uppercase tracking-wider text-[11px]">Resources</span>
              <ul className="space-y-2 text-[#5B6B85]"><li><Link href="#pricing" className="hover:text-white transition-colors">Pricing Plans</Link></li><li><Link href="#resources" className="hover:text-white transition-colors">Help Center &amp; FAQ</Link></li><li><Link href="#blog" className="hover:text-white transition-colors">GST Guide 2026</Link></li><li><Link href="#blog" className="hover:text-white transition-colors">HSN Code Search</Link></li></ul>
            </div>
            <div className="space-y-3">
              <span className="font-bold text-white uppercase tracking-wider text-[11px]">Company</span>
              <ul className="space-y-2 text-[#5B6B85]"><li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li><li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li><li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li><li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li></ul>
            </div>
          </div>
          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#5B6B85]">
            <div>© 2026 Zobay Ledgers. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <span>Security Audited</span>
              <span>ISO 27001 Certified</span>
              <span>Made in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}