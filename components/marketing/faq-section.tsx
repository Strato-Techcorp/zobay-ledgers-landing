"use client";

import { useState } from "react";
import { appRoute } from "@/lib/appUrl";

const FAQS = [
  {
    q: "Is Zobay Ledgers compliant with Indian GST rules?",
    a: "Yes, Zobay Ledgers is 100% compliant with the latest GST council regulations. It automatically calculates CGST, SGST, IGST, supports reverse charges, e-Way bills, and exports GSTR-1 and GSTR-3B audit-ready JSON/Excel sheets.",
  },
  {
    q: "Can my accountant directly download GSTR data?",
    a: "Absolutely. You can give your accountant a dedicated Staff login with 'Viewer' or 'Accountant' permissions, allowing them to download tax reports, ledger summaries, and expense sheets without seeing sensitive business settings.",
  },
  {
    q: "Can I import my existing items from Excel or Tally?",
    a: "Yes! Our bulk stock importer provides a pre-formatted sample CSV template. You can paste your items, SKUs, categories, and opening stock, and import thousands of products in one click.",
  },
  {
    q: "Is my financial data secure and backed up?",
    a: "Your data is stored in enterprise-grade encrypted databases with daily automated backups. Only authorized members of your organization can access your records.",
  },
  {
    q: "What happens if I exceed my invoice limit on Starter?",
    a: "You will receive a notification when you are near the limit. You can easily upgrade to the Professional plan anytime to enjoy unlimited invoices without any disruption.",
  },
  {
    q: "Can I assign specific staff roles with view-only permissions?",
    a: "Yes, our Role & Access Control system allows you to create custom roles like Sales Rep, Cashier, or Inventory Manager, choosing exactly which modules they can view, create, or edit.",
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="resources" className="w-full bg-white py-[84px]">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[30px] items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-0.5 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0F2B5E]" />
              <span className="text-[10px] font-normal leading-[15.5px] text-[#2A2C33]">
                FAQ
              </span>
            </div>
            <h2 className="text-[28px] md:text-[34px] font-medium tracking-[-0.8px] text-[#0F2B5E]">
              Frequently Asked Questions
            </h2>
            <p className="text-[12px] md:text-[13px] text-[#686F76] leading-relaxed">
              Have questions about how Zobay Ledgers works for your shop or enterprise? We&apos;ve got answers.
            </p>
            <div className="pt-2">
              <a
                href={appRoute("/login")}
                className="inline-flex px-5 py-2.5 rounded-full bg-[#0F2B5E] text-white text-xs font-semibold hover:bg-black transition-colors"
              >
                Ask Support
              </a>
            </div>
          </div>
          <div className="lg:col-span-8 space-y-[8px]">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className="rounded-[14px] bg-[#E6F0F4] border border-[#D5DEEC] overflow-hidden transition-all">
                  <button type="button" onClick={() => setOpenIdx(isOpen ? null : idx)} className="w-full p-[18px] md:p-[20px] text-left flex items-center justify-between gap-[16px] cursor-pointer">
                    <span className="font-[--font-inter] text-[13px] font-bold text-[#0F2B5E]">{faq.q}</span>
                    <span className="text-[16px] text-[#5B6B85] transition-transform">{isOpen ? "–" : "+"}</span>
                  </button>
                  {isOpen && (<div className="px-[20px] pb-[20px] text-[11.5px] text-[#5B6B85] leading-relaxed border-t border-[#D5DEEC]/50 pt-[3px]">{faq.a}</div>)}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}