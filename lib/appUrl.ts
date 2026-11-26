/**
 * Resolves redirect URLs from .env variables:
 * - NEXT_PUBLIC_LOGIN_URL
 * - NEXT_PUBLIC_REGISTER_URL
 * - NEXT_PUBLIC_APP_URL (fallback base URL)
 */
export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://dev.billing-books.zobay.in"
).replace(/\/+$/, "");

export const LOGIN_URL = (
  process.env.NEXT_PUBLIC_LOGIN_URL || `${APP_URL}/login`
).replace(/\/+$/, "");

export const REGISTER_URL = (
  process.env.NEXT_PUBLIC_REGISTER_URL || `${APP_URL}/register`
).replace(/\/+$/, "");

/**
 * Builds an absolute redirect URL for Login, Register, or any main app route.
 */
export function appRoute(path: string): string {
  const [rawPath, query] = path.split("?");
  const normalized = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  const suffix = query ? `?${query}` : "";

  if (normalized === "/login") {
    return `${LOGIN_URL}${suffix}`;
  }
  if (normalized === "/register") {
    return `${REGISTER_URL}${suffix}`;
  }
  return `${APP_URL}${normalized}${suffix}`;
}
