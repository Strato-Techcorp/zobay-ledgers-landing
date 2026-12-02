import ZobayLanding from "@/components/marketing/ZobayLanding";

export default async function LandingPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const initialPage = slug?.[0] || "Home";
  const initialSec = slug?.[1] || "";

  return <ZobayLanding initialPage={initialPage} initialSec={initialSec} />;
}
