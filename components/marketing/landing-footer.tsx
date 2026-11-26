import Link from "next/link";

export default function LandingFooter() {
  return (
    <footer className="border-t border-[#ececf0] bg-white py-[8px]">
      <div className="mx-auto w-full max-w-[1120px] px-4 lg:px-0 py-[32px]">
        <div className="flex flex-col items-center justify-between gap-[16px] md:flex-row">
          <div>
            <p className="text-sm font-semibold text-[#101114]">Zobay Ledgers</p>
            <p className="mt-[0.5px] text-[11px] text-[#9a9da6]">Billing, GST and accounts for your business.</p>
          </div>
          <nav className="flex items-center gap-[20px]">
            <Link href="/login" className="text-[11px] font-medium text-[#6b6f76] transition-colors hover:text-[#101114]">Sign in</Link>
            <Link href="/register" className="text-[11px] font-medium text-[#6b6f76] transition-colors hover:text-[#101114]">Get started</Link>
          </nav>
        </div>
        <div className="mt-[20px] flex items-center justify-between border-t border-[#ececf0] pt-[12px]">
          <p className="text-[11px] text-[#9a9da6]">© 2026 Zobay Ledgers</p>
          <p className="text-[11px] text-[#9a9da6]">Made in India</p>
        </div>
      </div>
    </footer>
  );
}