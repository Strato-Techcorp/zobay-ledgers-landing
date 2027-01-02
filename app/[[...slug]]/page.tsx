import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ZobayLanding from "@/components/marketing/ZobayLanding";

const VALID_PAGES = new Set([
  "home",
  "product",
  "features",
  "solutions",
  "pricing",
  "resources",
  "about",
  "bookdemo",
  "terms",
  "privacy",
  "cookies",
  "refund",
  "invoicing",
  "gst",
  "eway",
  "einvoice",
  "purchases",
  "inventory",
  "accounting",
  "parties",
  "staff",
  "store",
  "retail",
  "wholesale",
  "manufacturing",
  "services",
  "businessowners",
  "blog",
  "invoicetemplates",
  "gstguide",
  "helpcentre",
  "customerstories",
  "company",
  "careers",
  "contact",
  "partners",
  "security",
]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonicalPath = slug && slug.length > 0 ? `/${slug.join("/")}` : "/";

  return {
    alternates: {
      canonical: canonicalPath,
    },
  };
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;

  if (slug && slug.length > 0) {
    if (slug.length > 2 || !VALID_PAGES.has(slug[0].toLowerCase())) {
      notFound();
    }
  }

  const initialPage = slug?.[0] || "Home";
  const initialSec = slug?.[1] || "";

  return <ZobayLanding initialPage={initialPage} initialSec={initialSec} />;
}
