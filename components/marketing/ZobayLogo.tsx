"use client";

import React from "react";

interface ZobayLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function ZobayLogo({ variant = "light", size = "md" }: ZobayLogoProps) {
  const isDarkBg = variant === "dark";
  const zColor = isDarkBg ? "#FFFFFF" : "#0F2B5E";
  const accentColor = isDarkBg ? "#2DD4BF" : "#1A8A9E";
  const iconH = size === "sm" ? 26 : 30;
  const iconW = Math.round((iconH * 285) / 210);

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        width={iconW}
        height={iconH}
        viewBox="46 80 290 212"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top-right page wing */}
        <path
          d="M251.728 142.809L328.521 129.684C315.591 167.492 306.188 213.92 299.136 250.945C299.528 213.528 307.559 166.121 316.571 140.654L245.264 151.624L251.728 142.809Z"
          fill={accentColor}
        />
        {/* Teal/Cyan swoosh curve */}
        <path
          d="M189.63 133.211C130.273 152.213 76.7928 186.495 58.5742 227.438C45.8409 255.452 57.9866 274.65 78.1641 282.29C110.096 294.827 150.647 284.836 184.537 273.278C204.323 266.422 221.17 258.194 231.357 253.297C191.002 260.545 151.822 269.36 119.303 269.556C86 269.948 72.0912 257.606 74.442 238.408C79.1436 205.889 128.902 162.204 189.63 133.211Z"
          fill={accentColor}
        />
        {/* Main Z + open book base */}
        <path
          d="M104.218 120.672L120.674 96.185C125.571 89.1326 132.428 86.5859 142.027 86.5859H296.199C306.777 86.5859 315.005 91.6793 307.365 99.907C280.331 126.745 223.716 172.389 162.792 222.148C239.192 216.858 277.392 233.118 315.005 273.865C284.445 256.43 246.049 246.831 209.612 246.243H110.683C99.1248 246.047 94.8151 241.542 103.239 232.726C135.758 197.66 189.826 153.191 242.718 113.228H142.027C128.314 113.228 117.147 115.775 104.218 120.672Z"
          fill={zColor}
        />
        {/* Ledger lines */}
        <path
          d="M245.105 170.023H290.868C292.406 170.023 293.047 170.938 292.791 172.769C292.534 174.729 291.509 175.71 289.714 175.71H244.336C242.797 175.71 242.157 174.795 242.413 172.965C242.669 171.004 243.567 170.023 245.105 170.023ZM231.261 187.082H287.984C289.522 187.082 290.099 188.063 289.714 190.023C289.458 191.854 288.432 192.769 286.638 192.769H230.107C228.44 192.769 227.799 191.854 228.184 190.023C228.44 188.063 229.466 187.082 231.261 187.082ZM227.03 204.337H284.907C286.317 204.337 286.83 205.318 286.445 207.278C286.061 209.108 285.035 210.023 283.369 210.023H225.877C224.21 210.023 223.569 209.108 223.954 207.278C224.21 205.318 225.236 204.337 227.03 204.337Z"
          fill={accentColor}
        />
      </svg>

      <span className="text-[17px] font-bold tracking-[-0.025em] leading-none whitespace-nowrap">
        <span style={{ color: zColor }}>Zobay </span>
        <span style={{ color: accentColor }}>Ledgers</span>
      </span>
    </span>
  );
}

export default ZobayLogo;
