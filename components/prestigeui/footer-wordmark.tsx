"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/prestigeui/prestige-brand";
import {
  FooterAnchor,
  SocialLinks,
  accentVars,
  defaultGroups,
  preventPlaceholder,
  ring,
  scrollToTop,
  type FooterGroup,
  type FooterLink,
} from "@/components/prestigeui/footer-ui";

type FooterWordmarkProps = {
  brand?: string;
  tagline?: string;
  logo?: React.ReactNode;
  onBrandClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  groups?: FooterGroup[];
  legalLinks?: FooterLink[];
  wordmarkText?: string;
  /** IANA time zone for the live clock in the bottom bar. */
  timeZone?: string;
  city?: string;
  className?: string;
};

const minuteStore = {
  subscribe(callback: () => void) {
    const id = window.setInterval(callback, 15_000);
    return () => window.clearInterval(id);
  },
};

export function useClock(timeZone: string) {
  return React.useSyncExternalStore(
    minuteStore.subscribe,
    () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date()),
    () => "",
  );
}

/**
 * The brand name set edge to edge. Its size is solved from the measured
 * width, so it fills the row exactly at any screen size, and a soft light
 * follows the pointer across the letters.
 */
export function Wordmark({ text }: { text: string }) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const measureRef = React.useRef<HTMLSpanElement>(null);
  const [shown, setShown] = React.useState(false);
  const [lit, setLit] = React.useState(false);

  React.useLayoutEffect(() => {
    const box = boxRef.current;
    const measure = measureRef.current;
    if (!box || !measure) return;
    // Size is written straight to the element: resizing never re-renders.
    const fit = () => {
      // Width at 100px. Negative tracking is also applied after the last
      // letter, which would let the glyphs overhang on the right, so the
      // measurement adds safety padding back.
      const natural = measure.getBoundingClientRect().width + 14;
      if (natural <= 14) return;
      const size = ((box.clientWidth - 8) / natural) * 100;
      box.style.setProperty("--wordmark-size", `${size}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit).catch(() => {});

    const checkInView = () => {
      const rect = box.getBoundingClientRect();
      if (rect.top <= (window.innerHeight || 800) + 60 && rect.bottom >= -60) {
        setShown(true);
        return true;
      }
      return false;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "60px 0px" },
    );
    io.observe(box);

    const onScroll = () => {
      if (checkInView()) {
        window.removeEventListener("scroll", onScroll);
        io.disconnect();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    checkInView();

    return () => {
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      io.disconnect();
    };
  }, [text]);

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--wx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--wy", `${event.clientY - box.top}px`);
    setLit(true);
  };

  const letters =
    "block whitespace-nowrap text-center font-[family-name:var(--font-wordmark)] font-bold leading-[1.08] tracking-[-0.02em] [font-size:var(--wordmark-size,18vw)]";

  return (
    <div
      ref={boxRef}
      aria-hidden
      onPointerDown={move}
      onPointerMove={move}
      onPointerLeave={() => setLit(false)}
      onPointerCancel={() => setLit(false)}
      className="group/wm relative overflow-hidden select-none pb-4 sm:pb-6 [--wx:50%] [--wy:50%]"
    >
      <style>{`
        @keyframes wm-green-sweep {
          0% {
            -webkit-mask-position: 140% 0;
            mask-position: 140% 0;
          }
          100% {
            -webkit-mask-position: -40% 0;
            mask-position: -40% 0;
          }
        }
        .wm-green-mask {
          -webkit-mask-image: linear-gradient(105deg, transparent 20%, rgba(0, 0, 0, 0.9) 45%, #000 50%, rgba(0, 0, 0, 0.9) 55%, transparent 80%);
          mask-image: linear-gradient(105deg, transparent 20%, rgba(0, 0, 0, 0.9) 45%, #000 50%, rgba(0, 0, 0, 0.9) 55%, transparent 80%);
          -webkit-mask-size: 220% 100%;
          mask-size: 220% 100%;
          animation: wm-green-sweep 5.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .wm-green-mask {
            animation: none;
            -webkit-mask-position: 50% 0;
            mask-position: 50% 0;
          }
        }
      `}</style>
      <span ref={measureRef} className="invisible absolute top-0 left-0 font-[family-name:var(--font-wordmark)] font-bold tracking-[-0.02em] whitespace-nowrap [font-size:100px]">
        {text}
      </span>
      <div
        className={cn(
          "pt-[0.04em] pb-[0.12em] transition-[transform,opacity] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none [font-size:var(--wordmark-size,18vw)]",
          shown ? "translate-y-0 opacity-100" : "translate-y-[18%] opacity-0",
        )}
      >
        <div className="relative">
          {/* Resting ink: clear and legible with a soft downward fade. */}
          <span
            className={cn(letters, "bg-clip-text text-transparent")}
            style={{
              backgroundImage:
                "linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 45%, transparent), color-mix(in oklab, var(--foreground) 16%, transparent) 92%)",
            }}
          >
            {text}
          </span>
          {/* Ambient neon-teal (#1A8A9E) shimmer animation mask */}
          <span
            className={cn(letters, "wm-green-mask pointer-events-none absolute inset-0 bg-clip-text text-transparent")}
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(165, 243, 252, 0.96) 8%, rgba(34, 211, 238, 0.92) 48%, rgba(26, 138, 158, 0.85) 96%)",
              filter: "drop-shadow(0 0 18px rgba(26, 138, 158, 0.8)) drop-shadow(0 0 36px rgba(34, 211, 238, 0.45))",
            }}
          >
            {text}
          </span>
          {/* Lit copy, revealed only around the pointer. */}
          <span
            className={cn(
              letters,
              "pointer-events-none absolute inset-0 bg-clip-text text-transparent opacity-0 transition-opacity duration-500 group-hover/wm:opacity-100 motion-reduce:hidden",
              lit && "opacity-100",
            )}
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(165, 243, 252, 0.98) 0%, rgba(26, 138, 158, 0.92) 92%)",
              filter: "drop-shadow(0 0 20px rgba(26, 138, 158, 0.85))",
              WebkitMaskImage: "radial-gradient(240px circle at var(--wx) var(--wy), #000, transparent 70%)",
              maskImage: "radial-gradient(240px circle at var(--wx) var(--wy), #000, transparent 70%)",
            }}
          >
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}

function FooterWordmark({
  brand = "Prestige UI",
  tagline = "Animated, accessible interface blocks you own as source. Copy one, or install the set.",
  logo,
  onBrandClick,
  groups = defaultGroups,
  legalLinks,
  wordmarkText,
  timeZone = "Europe/Berlin",
  city = "Berlin",
  className,
}: FooterWordmarkProps) {
  const footerRef = React.useRef<HTMLElement>(null);
  const time = useClock(timeZone);

  return (
    <footer
      ref={footerRef}
      className={cn("w-full overflow-hidden border-t border-border bg-background font-sans text-foreground", accentVars, className)}
    >
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div className="flex flex-col items-start">
            <a
              href="#"
              onClick={onBrandClick ?? preventPlaceholder}
              className={cn("inline-flex items-center gap-2.5 rounded-md text-[16px] font-semibold tracking-[-0.02em]", ring)}
            >
              {logo ?? <BrandMark className="size-7" />}
              {brand}
            </a>
            <p className="mt-4 max-w-[34ch] text-[14px] leading-[1.6] text-pretty text-foreground/60">{tagline}</p>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="text-[13px] font-medium">{group.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <FooterAnchor link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border py-5 text-[12.5px] text-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>© 2026 {brand}. All rights reserved.</p>
            {legalLinks?.map((link) => (
              <FooterAnchor key={link.label} link={link} className="text-[12.5px] text-foreground/50" />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#" onClick={preventPlaceholder} className={cn("rounded-sm transition-colors hover:text-foreground", ring)}>
              Status: <span className="text-foreground/75">operational</span>
            </a>
            <span className="tabular-nums" suppressHydrationWarning>
              {city}
              {time ? ` ${time}` : ""}
            </span>
            <button
              type="button"
              onClick={() => scrollToTop(footerRef.current)}
              className={cn(
                "group inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-foreground/60 transition-colors hover:text-foreground",
                ring,
              )}
            >
              Back to top
              <ArrowUp className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-2 sm:px-4">
        <Wordmark text={wordmarkText ?? brand} />
      </div>
    </footer>
  );
}

export { FooterWordmark, type FooterWordmarkProps };
