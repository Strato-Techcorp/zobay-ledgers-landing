import type { NextConfig } from "next";

const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://dev.billing-books.zobay.in"
).replace(/\/+$/, "");

const LOGIN_URL = (
  process.env.NEXT_PUBLIC_LOGIN_URL || `${APP_URL}/login`
).replace(/\/+$/, "");

const REGISTER_URL = (
  process.env.NEXT_PUBLIC_REGISTER_URL || `${APP_URL}/register`
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/login",
        destination: LOGIN_URL,
        permanent: false,
      },
      {
        source: "/register",
        destination: REGISTER_URL,
        permanent: false,
      },
      {
        source: "/dashboard/:path*",
        destination: `${APP_URL}/dashboard/:path*`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
