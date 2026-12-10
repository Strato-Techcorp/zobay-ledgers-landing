"use client";

import React from "react";
import { motion } from "framer-motion";

const CARD_BASE =
  "group relative flex flex-col justify-between rounded-[20px] border border-white/20 bg-white/[0.06] backdrop-blur-xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(4,12,28,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.09] hover:border-[#22D3EE]/50 hover:shadow-[0_24px_60px_rgba(45,212,191,0.18),inset_0_1px_0_rgba(255,255,255,0.3)] overflow-hidden";

const INSET_BOX =
  "mt-4 rounded-[12px] border border-white/15 bg-white/[0.06] backdrop-blur-md px-4 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-colors duration-300 group-hover:border-[#22D3EE]/45";

export default function SecurityIsometricCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {/* ================= CARD 1: Automated Compliance (Pop-up Animation) ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0 }}
        className={CARD_BASE}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-48 opacity-65 transition-opacity duration-300 group-hover:opacity-95"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(34, 211, 238, 0.34), transparent 70%)",
          }}
        />

        <div className="relative flex h-[210px] items-center justify-center">
          <svg
            viewBox="0 0 240 200"
            className="h-full w-full max-w-[240px] overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="isoBase1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#262B36" />
                <stop offset="100%" stopColor="#141820" />
              </linearGradient>
              <linearGradient id="isoScreen1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(34, 211, 238, 0.36)" />
                <stop offset="100%" stopColor="rgba(26, 138, 158, 0.08)" />
              </linearGradient>
              <filter id="tealGlow1" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="6" result="blur1" /><feGaussianBlur stdDeviation="2.5" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur1" /><feMergeNode in="blur2" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Isometric Platform */}
            <g transform="translate(0, 14)">
              <polygon
                points="120,108 192,144 120,180 48,144"
                fill="url(#isoBase1)"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.2"
              />
              <polygon
                points="48,144 120,180 120,189 48,153"
                fill="#10131A"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <polygon
                points="192,144 120,180 120,189 192,153"
                fill="#181C24"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <path
                d="M72 132 L144 168 M96 120 L168 156 M72 156 L144 120 M96 168 L168 132"
                stroke="rgba(26, 138, 158, 0.12)"
                strokeWidth="0.9"
              />
              {/* Projector slot */}
              <motion.ellipse
                cx="120"
                cy="142"
                rx="24"
                ry="10"
                fill="rgba(34, 211, 238, 0.65)"
                filter="url(#tealGlow1)"
                animate={{ opacity: [0.3, 0.95, 0.95, 0.3], scale: [0.85, 1.08, 1, 0.85] }}
                transition={{
                  duration: 4.2,
                  times: [0, 0.25, 0.82, 1],
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                style={{ transformOrigin: "120px 142px" }}
              />
            </g>

            {/* Pop-up Compliance Glass Panel rising from base */}
            <motion.g
              animate={{
                y: [38, -2, 0, 0, 38],
                scale: [0.72, 1.04, 1, 1, 0.72],
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{
                duration: 4.2,
                times: [0, 0.22, 0.3, 0.82, 1],
                repeat: Infinity,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "120px 136px" }}
            >
              <polygon
                points="66,52 174,20 174,104 66,136"
                fill="url(#isoScreen1)"
                stroke="#22D3EE"
                strokeWidth="1.5"
                filter="url(#tealGlow1)"
              />
              <line
                x1="80"
                y1="62"
                x2="132"
                y2="46"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Glowing Checkmark drawing in after pop-up */}
              <motion.path
                d="M98 88 L112 96 L146 60"
                stroke="#22D3EE"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#tealGlow1)"
                animate={{
                  pathLength: [0, 0, 1, 1, 0],
                  opacity: [0, 0.2, 1, 1, 0],
                }}
                transition={{
                  duration: 4.2,
                  times: [0, 0.2, 0.42, 0.82, 1],
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            </motion.g>
          </svg>
        </div>

        <div className={INSET_BOX}>
          <h3 className="text-[16px] font-semibold text-white tracking-[-0.01em]">
            SOC 2 Controls
          </h3>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#94A3B8]">
            Security, confidentiality, and data controls built in alignment with SOC 2 Type II standards.
          </p>
        </div>
      </motion.div>

      {/* ================= CARD 2: 24/7 Threat Detection (Banging Impact + Shockwave + Node Pulse) ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className={CARD_BASE}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-48 opacity-65 transition-opacity duration-300 group-hover:opacity-95"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(34, 211, 238, 0.34), transparent 70%)",
          }}
        />

        <div className="relative flex h-[210px] items-center justify-center">
          <svg
            viewBox="0 0 240 200"
            className="h-full w-full max-w-[240px] overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="isoTowerLeft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#242A36" />
                <stop offset="100%" stopColor="#12161E" />
              </linearGradient>
              <linearGradient id="isoTowerRight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1A1F29" />
                <stop offset="100%" stopColor="#0E1118" />
              </linearGradient>
            </defs>

            {/* Isometric Base */}
            <g transform="translate(0, 14)">
              <polygon
                points="120,112 188,146 120,180 52,146"
                fill="url(#isoBase1)"
                stroke="rgba(26, 138, 158, 0.35)"
                strokeWidth="1.2"
              />
              <polygon
                points="52,146 120,180 120,188 52,154"
                fill="#0F1218"
                stroke="rgba(255,255,255,0.08)"
              />
              <polygon
                points="188,146 120,180 120,188 188,154"
                fill="#171B23"
                stroke="rgba(255,255,255,0.08)"
              />
            </g>

            {/* Expanding Shockwave Rings on Impact */}
            <motion.ellipse
              cx="120"
              cy="150"
              rx="42"
              ry="20"
              stroke="#22D3EE"
              strokeWidth="2.2"
              filter="url(#tealGlow1)"
              animate={{
                scale: [0.35, 0.35, 1.55, 1.75],
                opacity: [0, 0.95, 0.35, 0],
              }}
              transition={{
                duration: 3.8,
                times: [0, 0.2, 0.45, 0.65],
                repeat: Infinity,
                ease: "easeOut",
              }}
              style={{ transformOrigin: "120px 150px" }}
            />

            {/* Banging Server Tower (Drops down with impact + bounce) */}
            <motion.g
              animate={{
                y: [-46, 0, -7, 0, 0, -46],
                opacity: [0.2, 1, 1, 1, 1, 0.2],
              }}
              transition={{
                duration: 3.8,
                times: [0, 0.2, 0.28, 0.36, 0.85, 1],
                repeat: Infinity,
                ease: "easeIn",
              }}
            >
              <polygon
                points="84,54 120,72 120,152 84,134"
                fill="url(#isoTowerLeft)"
                stroke="#22D3EE"
                strokeWidth="1.2"
              />
              <polygon
                points="156,54 120,72 120,152 156,134"
                fill="url(#isoTowerRight)"
                stroke="#22D3EE"
                strokeWidth="1.2"
              />
              <polygon
                points="120,36 156,54 120,72 84,54"
                fill="#1F2937"
                stroke="#22D3EE"
                strokeWidth="1.3"
              />
              <polygon
                points="120,44 139,54 120,64 101,54"
                fill="rgba(26, 138, 158, 0.88)"
                filter="url(#tealGlow1)"
              />
              {[0, 1, 2, 3].map((row) => (
                <line
                  key={row}
                  x1="92"
                  y1={76 + row * 14}
                  x2="112"
                  y2={86 + row * 14}
                  stroke="#22D3EE"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}
            </motion.g>

            {/* Network Nodes pulsing right on impact */}
            <motion.g
              animate={{
                opacity: [0.35, 0.35, 1, 0.55, 0.35],
                scale: [0.95, 0.95, 1.12, 1, 0.95],
              }}
              transition={{
                duration: 3.8,
                times: [0, 0.19, 0.26, 0.5, 1],
                repeat: Infinity,
                ease: "easeOut",
              }}
              style={{ transformOrigin: "120px 100px" }}
            >
              <line x1="84" y1="88" x2="48" y2="72" stroke="#22D3EE" strokeWidth="1.4" />
              <rect x="38" y="62" width="12" height="12" rx="2" fill="#18222C" stroke="#22D3EE" strokeWidth="1.4" filter="url(#tealGlow1)" />

              <line x1="84" y1="116" x2="54" y2="128" stroke="#22D3EE" strokeWidth="1.4" />
              <rect x="44" y="122" width="12" height="12" rx="2" fill="#18222C" stroke="#22D3EE" strokeWidth="1.4" filter="url(#tealGlow1)" />

              <line x1="156" y1="96" x2="190" y2="82" stroke="#22D3EE" strokeWidth="1.4" />
              <rect x="186" y="72" width="12" height="12" rx="2" fill="#18222C" stroke="#22D3EE" strokeWidth="1.4" filter="url(#tealGlow1)" />
            </motion.g>
          </svg>
        </div>

        <div className={INSET_BOX}>
          <h3 className="text-[16px] font-semibold text-white tracking-[-0.01em]">
            ISO 27001 Aligned
          </h3>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#94A3B8]">
            Information security practices following ISO 27001 guidelines to keep your ledger data intact.
          </p>
        </div>
      </motion.div>

      {/* ================= CARD 3: Zero-Trust Encryption (Floating Lock + Rotating Shackle + Glowing Light) ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        className={CARD_BASE}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-48 opacity-65 transition-opacity duration-300 group-hover:opacity-95"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(34, 211, 238, 0.34), transparent 70%)",
          }}
        />

        <div className="relative flex h-[210px] items-center justify-center">
          <svg
            viewBox="0 0 240 200"
            className="h-full w-full max-w-[240px] overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="beamGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="rgba(34, 211, 238, 0.72)" />
                <stop offset="100%" stopColor="rgba(26, 138, 158, 0)" />
              </linearGradient>
            </defs>

            {/* Pedestal Base */}
            <g transform="translate(0, 14)">
              <polygon
                points="120,108 190,143 120,178 50,143"
                fill="url(#isoBase1)"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.2"
              />
              <polygon
                points="50,143 120,178 120,187 50,152"
                fill="#10131A"
                stroke="rgba(255,255,255,0.08)"
              />
              <polygon
                points="190,143 120,178 120,187 190,152"
                fill="#181C24"
                stroke="rgba(255,255,255,0.08)"
              />
              <polygon
                points="120,116 154,133 120,150 86,133"
                fill="#222733"
                stroke="rgba(34, 211, 238, 0.65)"
                strokeWidth="1"
              />
              <motion.polygon
                points="120,122 140,132 120,142 100,132"
                fill="rgba(26, 138, 158, 0.92)"
                filter="url(#tealGlow1)"
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </g>

            {/* Glowing Green Volumetric Beam */}
            <motion.polygon
              points="100,146 140,146 164,48 76,48"
              fill="url(#beamGrad)"
              animate={{ opacity: [0.4, 0.85, 0.4] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Smoothly Floating Lock */}
            <motion.g
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              filter="url(#tealGlow1)"
            >
              {/* Rotating Shackle */}
              <motion.path
                d="M106 60 V46 C106 37 134 37 134 46 V60"
                stroke="#22D3EE"
                strokeWidth="4.5"
                strokeLinecap="round"
                animate={{ scaleX: [1, -1, 1] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "120px 50px" }}
              />
              {/* Lock Body */}
              <rect
                x="96"
                y="58"
                width="48"
                height="40"
                rx="8"
                fill="#141B24"
                stroke="#22D3EE"
                strokeWidth="1.6"
              />
              {/* Glowing Keyhole */}
              <circle cx="120" cy="75" r="4" fill="#22D3EE" />
              <path d="M118 78 L122 78 L123 87 L117 87 Z" fill="#22D3EE" />
            </motion.g>
          </svg>
        </div>

        <div className={INSET_BOX}>
          <h3 className="text-[16px] font-semibold text-white tracking-[-0.01em]">
            Data Protection
          </h3>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#94A3B8]">
            Continuous threat monitoring, automated backups, and 256-bit encryption in transit and at rest.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
