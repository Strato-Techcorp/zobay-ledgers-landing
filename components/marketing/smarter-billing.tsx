"use client";

export default function SmarterBilling() {
  return (
    <section id="product" className="w-full bg-white py-[84px]">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0">
        <div className="text-center space-y-2 mb-[12px]">
          <div className="inline-flex items-center gap-[7px] rounded-full border border-[#ececf0] bg-white px-3 py-[5px] font-[--font-inter] text-[10px] text-[#2a2c33]">
            <span className="h-2 w-2 rounded-full bg-[#101114] block" />
            <span>Why Choose Us</span>
          </div>
          <h2 className="font-[--font-inter] text-[30px] font-medium leading-[1.15] tracking-[-0.03em] text-[#101114] mb-[8px]">
            Everything for Smarter Billing
          </h2>
          <p className="font-[--font-inter] text-[12px] leading-[1.55] text-[#6b6f76] max-w-[450px] mx-auto">
            Manage your money with ease, speed and confidence.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px]">
          <div className="rounded-[20px] bg-[#f5f5f7] border border-[#ececf0] p-[22px] shadow-xs transition-all hover:shadow-sm">
            <div className="w-8 h-8 rounded-lg bg-[#cfe3ff]/30 text-[#3b6cf6] flex items-center justify-center mb-[6px]">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <h3 className="font-[--font-inter] text-[16px] font-semibold text-[#101114] mb-[6px]">Smart Billing</h3>
            <p className="font-[--font-inter] text-[11.5px] text-[#6b6f76] leading-relaxed mb-[10px]">Generate professional, GST-compliant tax invoices in seconds.</p>
            <div className="rounded-[16px] bg-white p-[16px] border border-[#ececf0] shadow-sm">
              <div className="flex items-center justify-between border-b border-[#f0f0f3] pb-[2px] mb-[3px]"><span className="font-mono font-bold text-[11px] text-slate-800">Invoice #1024</span><span className="text-[10px] font-semibold text-[#1c8a3f] bg-[#e4f6e9] px-2 py-[0.5px] rounded-full">Paid</span></div>
              <div className="space-y-[1px] text-[11px]"><div className="flex justify-between text-slate-700"><span>Designing collection</span><span className="font-mono font-bold">$400.00</span></div><div className="flex justify-between text-[#6b6f76] text-[10px]"><span>Recycling items &amp; fee</span><span className="font-mono">$200.00</span></div></div>
              <div className="border-t border-dashed border-[#ececf0] pt-[2px] flex justify-between items-center mt-[3px]"><span className="text-[11px] font-bold text-[#101114]">Total</span><span className="text-[13px] font-extrabold text-[#101114] font-mono">$600.00</span></div>
            </div>
          </div>
          <div className="relative rounded-[20px] overflow-hidden min-h-[360px] bg-gradient-to-b from-[#4699CD] via-[#7BB3EE] to-[#A0C8F5] p-[22px] shadow-xs flex flex-col justify-between">
            <div className="relative z-10 space-y-1 text-white"><div className="text-[34px] font-extrabold font-[--font-inter] tracking-tight">50K+</div><div className="text-[10px] font-medium text-white/90">Businesses powered across India</div></div>
            <div className="relative z-10 pt-[8px] flex items-center justify-center"><div className="w-[36px] h-[36px] rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-lg"><span className="text-[24px]">🤝</span></div></div>
            <div className="relative z-10 text-center mt-[4px]"><span className="text-[11px] font-semibold text-white bg-black/30 backdrop-blur-md px-3 py-[1px] rounded-full border border-white/20">Trusted by 50,000+ SMBs</span></div>
          </div>
          <div className="rounded-[20px] bg-[#f5f5f7] border border-[#ececf0] p-[22px] shadow-xs transition-all hover:shadow-sm flex flex-col justify-between">
            <div className="w-8 h-8 rounded-lg bg-[#cfe3ff]/30 text-[#3b6cf6] flex items-center justify-center mb-[6px]"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 1 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 2 2 0 0 1 2.11 2A12.84 12.84 0 0 1 22 16.92z"/></svg></div>
            <h3 className="font-[--font-inter] text-[16px] font-semibold text-[#101114] mb-[6px]">Vendor Connect</h3>
            <p className="font-[--font-inter] text-[11.5px] text-[#6b6f76] leading-relaxed mb-[10px]">Real-time transaction alerts &amp; automated payment reminders.</p>
            <div className="mt-[6px] rounded-[16px] bg-white p-[16px] border border-[#ececf0] shadow-sm text-center">
              <div className="w-[40px] h-[40px] rounded-full bg-[#e4f6e9] text-[#1c8a3f] mx-auto flex items-center justify-center mb-[3px]"><svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
              <div className="text-xs font-bold text-[#101114] mb-[2px]">Transfer Complete</div>
              <p className="text-[10px] text-[#6b6f76] max-w-[200px] mx-auto leading-relaxed">The $600.00 transfer has successfully been settled.</p>
              <div className="bg-[#f5f5f7] rounded-lg p-[2px] text-[10px] flex justify-between font-mono text-[#6b6f76] mt-[3px]"><span>Sent to: Apex Retail</span><span className="font-bold text-[#101114]">$600.00</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}