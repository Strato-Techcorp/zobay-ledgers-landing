"use client";

import React from "react";
import Image from "next/image";

interface ZobayLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function ZobayLogo({ variant = "light", size = "md" }: ZobayLogoProps) {
  const isDarkBg = variant === "dark";
  const imgH = size === "sm" ? 24 : 30;
  const imgW = isDarkBg
    ? Math.round((imgH * 1350) / 225)
    : Math.round((imgH * 459) / 73);

  return (
    <span className="inline-flex items-center select-none">
      <Image
        src={isDarkBg ? "/images/brand/logo-footer.svg" : "/images/brand/logo.png"}
        alt="Zobay Ledgers"
        width={imgW}
        height={imgH}
        priority
        className="h-auto w-auto object-contain"
        style={{ height: imgH }}
      />
    </span>
  );
}

export default ZobayLogo;
