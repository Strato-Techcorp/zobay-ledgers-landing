import type { MetadataRoute } from "next";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://zobay-ledgers-landing.vercel.app"
).replace(/\/+$/, "");

const ROUTES = [
  "",
  "/Product",
  "/Solutions",
  "/Pricing",
  "/Resources",
  "/About",
  "/About/contact",
  "/BookDemo",
  "/Terms",
  "/Privacy",
  "/Cookies",
  "/Refund",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
