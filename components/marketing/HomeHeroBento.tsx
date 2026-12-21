"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { appRoute } from "@/lib/appUrl";

export default function HomeHeroBento() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      aria-label="Zobay Ledgers overview"
      className="relative overflow-hidden bg-[#FBFBFD]"
    >
      {/* PrestigeUI-style flowing liquid-silk aurora ribbons in Zobay navy-teal theme */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <defs>
            <filter id="zobay-aurora-blur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="52" />
            </filter>
            <linearGradient id="zobay-teal-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#168D9A" stopOpacity="0.24" />
              <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#168D9A" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="zobay-sky-ribbon" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.26" />
              <stop offset="55%" stopColor="#3155D9" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#168D9A" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="zobay-navy-ribbon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0F2B5E" stopOpacity="0.13" />
              <stop offset="50%" stopColor="#16366C" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          <g filter="url(#zobay-aurora-blur)">
            {/* Sweeping Teal Silk Ribbon */}
            <motion.path
              d="M-180,140 C160,20 420,340 780,210 C1120,90 1320,260 1620,120 L1620,340 C1300,450 1080,280 740,400 C390,520 140,220 -180,320 Z"
              fill="url(#zobay-teal-ribbon)"
              animate={
                reduce
                  ? undefined
                  : {
                      x: [0, 55, -25, 0],
                      y: [0, -35, 25, 0],
                      rotate: [0, 3, -2, 0],
                      scale: [1, 1.05, 0.98, 1],
                    }
              }
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "720px 300px" }}
            />

            {/* Counter-Sweeping Ice Sky & Cobalt Ribbon */}
            <motion.path
              d="M-140,460 C220,340 520,580 880,410 C1200,260 1380,420 1620,300 L1620,540 C1340,650 1120,490 790,620 C450,750 180,530 -140,650 Z"
              fill="url(#zobay-sky-ribbon)"
              animate={
                reduce
                  ? undefined
                  : {
                      x: [0, -60, 30, 0],
                      y: [0, 30, -30, 0],
                      rotate: [0, -3.5, 2, 0],
                      scale: [1.02, 0.96, 1.06, 1.02],
                    }
              }
              transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "720px 480px" }}
            />

            {/* Deep Navy Depth Ribbon */}
            <motion.path
              d="M120,660 C420,520 720,700 1080,530 C1300,420 1480,520 1640,460 L1640,760 C1320,820 980,740 620,820 C360,860 180,780 120,660 Z"
              fill="url(#zobay-navy-ribbon)"
              animate={
                reduce
                  ? undefined
                  : {
                      x: [0, 45, -35, 0],
                      y: [0, -25, 20, 0],
                      rotate: [0, 2.5, -2.5, 0],
                    }
              }
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "820px 640px" }}
            />

            {/* Luminous Diagonal White Channel for Crisp Contrast */}
            <motion.path
              d="M-120,310 C240,190 540,430 910,270 C1210,140 1420,240 1600,150 L1600,270 C1380,360 1160,260 870,390 C510,550 210,310 -120,420 Z"
              fill="#FFFFFF"
              fillOpacity="0.82"
              animate={
                reduce
                  ? undefined
                  : {
                      x: [0, -30, 20, 0],
                      y: [0, 20, -15, 0],
                    }
              }
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        </svg>

        {/* Seamless bottom fade into the white section below */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(251, 251, 253, 0.12) 0%, transparent 32%, rgba(255, 255, 255, 0.65) 82%, #ffffff 100%)",
          }}
        />
      </div>

      <div className="container-x relative z-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-[45%_55%] lg:gap-0">
        <div className="self-center pt-8 text-center lg:py-8 lg:text-left">
          <motion.h1
            {...fade(0)}
            className="text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0B0B0F] sm:text-[52px] lg:text-[clamp(44px,4.8vw,66px)]"
            style={{ fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="block whitespace-nowrap">Every invoice,</span>
            <span className="block whitespace-nowrap">tax split, and rupee</span>
            <span className="block whitespace-nowrap">accounted for.</span>
          </motion.h1>
          <motion.p
            {...fade(0.1)}
            className="mx-auto mt-6 max-w-[500px] text-base leading-[1.6] text-[#5F6673] sm:text-lg lg:mx-0"
          >
            One workspace for GST invoicing, e-way bills, inventory, and party ledgers—engineered so your team can bill in seconds and stay audit-ready every day.
          </motion.p>
          <motion.div
            {...fade(0.2)}
            className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            <a href={appRoute("/register")} className="btn dk group">
              Get Started
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#features" className="btn wh border border-[#D5DEEC]">
              Download the App
            </a>
          </motion.div>
        </div>

        <motion.div
          {...fade(0.15)}
          className="relative mx-auto flex w-full max-w-[720px] select-none items-end justify-center pt-4 lg:left-31 lg:pt-6"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/heroSection.svg?v=7"
            alt="Zobay Ledgers mobile app"
            width={1089}
            height={1120}
            className="h-auto w-full max-w-[640px]"
          />
        </motion.div>
      </div>
    </section>
  );
}
