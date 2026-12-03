"use client";

const TESTIMONIALS = [
  {
    name: "Rajesh Sharma",
    role: "Founder, Sharma Textiles",
    quote: "Zobay Ledgers reduced my GST filing time from 3 days to just 2 hours every month.",
    avatar: "👨‍💼",
    bgColor: "bg-[#F3E5D8]",
  },
  {
    name: "Vikram Patel",
    role: "Proprietor, Patel Electronics",
    quote: "Stock tracking used to be my biggest headache. Now I get low stock alerts on WhatsApp instantly.",
    avatar: "👔",
    bgColor: "bg-[#D8E6F3]",
  },
  {
    name: "Ananya Gupta",
    role: "Managing Director, Gupta Retail",
    quote: "Managing invoices and 20+ staff accounts in 4 different stores has never been this seamless.",
    avatar: "👩‍💼",
    bgColor: "bg-[#E5D8F3]",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-white py-[84px]">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-[12px]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-[7px] rounded-full border border-[#D5DEEC] bg-white px-3 py-[5px] font-[--font-inter] text-[10px] text-[#2a2c33]">
              <span className="h-2 w-2 rounded-full bg-[#0A2645] block" />
              <span>Social Proof</span>
            </div>
            <h2 className="font-[--font-inter] text-[30px] font-medium leading-[1.15] tracking-[-0.03em] text-[#0A2645]">
              Trusted by Business Owners Across India
            </h2>
          </div>
          <p className="font-[--font-inter] text-[12px] leading-[1.55] text-[#5B6B85] max-w-[360px] leading-relaxed">
            See how entrepreneurs across retail, wholesale, and services are saving hours every week.
          </p>
        </div>
        <div className="space-y-[14px]">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-[32px] items-start">
              <div className="md:col-span-3">
                <div className={`w-[36px] h-[36px] rounded-[16px] ${t.bgColor} flex items-center justify-center text-[24px] font-bold shrink-0 text-[#0A2645]`}>
                  {t.avatar}
                </div>
              </div>
              <div className="md:col-span-9 space-y-4 text-left">
                <blockquote className="font-[--font-inter] text-[22px] font-medium leading-[1.32] tracking-[-0.025em] text-[#0A2645]">&ldquo;{t.quote}&rdquo;</blockquote>
                <div>
                  <div className="font-[--font-inter] text-sm font-bold text-[#0A2645]">{t.name}</div>
                  <div className="font-[--font-inter] text-[11px] text-[#5B6B85]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}