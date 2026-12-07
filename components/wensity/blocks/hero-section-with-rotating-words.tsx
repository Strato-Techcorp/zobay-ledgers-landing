"use client";

import React, {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { appRoute } from "@/lib/appUrl";

export interface HeroBadge {
  label: string;
  href?: string;
}

export interface HeroCtaAction {
  label: string;
  href: string;
  external?: boolean;
  ariaLabel?: string;
}

export interface HeroTrustMetric {
  label: string;
  value: string;
}

export interface HeroSectionWithRotatingWordsProps {
  /** Optional announcement pill rendered above the headline. */
  badge?: HeroBadge;
  /** Static text rendered before the rotating word. */
  headlinePrefix?: string;
  /** Words or short phrases cycled in the highlighted slot. */
  rotatingWords?: readonly string[];
  /** Static text rendered after the rotating word. */
  headlineSuffix?: string;
  /** Supporting subtitle beneath the main heading. */
  description?: string;
  /** Primary call-to-action button configuration. */
  primaryCta?: HeroCtaAction;
  /** Secondary call-to-action button configuration. */
  secondaryCta?: HeroCtaAction;
  /** Compact trust metrics displayed below the CTAs. */
  trustMetrics?: readonly HeroTrustMetric[];
  /** Interval in milliseconds between word transitions. */
  rotationIntervalMs?: number;
  /** Optional callback fired whenever the active word index changes. */
  onWordChange?: (word: string, index: number) => void;
  /** Additional classes applied to the outer `<section>`. */
  className?: string;
}

const DEFAULT_ROTATING_WORDS: readonly string[] = [
  "GST Billing",
  "E-Invoicing",
  "Inventory",
  "Party Ledgers",
  "Tax Filing",
] as const;

const DEFAULT_TRUST_METRICS: readonly HeroTrustMetric[] = [
  { value: "50,000+", label: "Indian businesses" },
  { value: "99.9%", label: "GST portal uptime" },
  { value: "< 8 sec", label: "Average invoice time" },
] as const;

/**
 * Hero section with an animated rotating-word headline, accessible motion
 * controls, dual CTAs, and trust metrics.
 */
export function HeroSectionWithRotatingWords({
  badge = {
    label: "Zobay Ledgers · GST & Accounting Built for India",
    href: "#features",
  },
  headlinePrefix = "Effortless",
  rotatingWords = DEFAULT_ROTATING_WORDS,
  headlineSuffix = "for modern Indian businesses.",
  description = "Create GST-compliant invoices, generate e-way bills, track godown stock, and reconcile party ledgers from one fast, audit-ready workspace.",
  primaryCta = {
    label: "Get Started Free",
    href: appRoute("/register"),
    external: true,
    ariaLabel: "Get started free with Zobay Ledgers",
  },
  secondaryCta = {
    label: "Explore Features",
    href: "#features",
    ariaLabel: "Explore Zobay Ledgers features",
  },
  trustMetrics = DEFAULT_TRUST_METRICS,
  rotationIntervalMs = 2600,
  onWordChange,
  className,
}: HeroSectionWithRotatingWordsProps) {
  const headingId = useId();
  const descriptionId = useId();
  const shouldReduceMotion = useReducedMotion();

  const words = useMemo(
    () => (rotatingWords.length > 0 ? rotatingWords : DEFAULT_ROTATING_WORDS),
    [rotatingWords]
  );

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>("");

  const safeIndex = activeIndex % words.length;
  const currentWord = words[safeIndex] ?? words[0];

  // Keep the longest word to reserve stable horizontal width and avoid layout shift.
  const longestWord = useMemo(
    () =>
      words.reduce((longest, candidate) =>
        candidate.length > longest.length ? candidate : longest
      ),
    [words]
  );

  useEffect(() => {
    if (shouldReduceMotion || isPaused || words.length <= 1) {
      return;
    }

    const intervalMs = Math.max(1200, rotationIntervalMs);
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % words.length;
        onWordChange?.(words[next] ?? words[0], next);
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPaused, onWordChange, rotationIntervalMs, shouldReduceMotion, words]);

  const handleSelectWord = useCallback(
    (index: number) => {
      const bounded = ((index % words.length) + words.length) % words.length;
      const word = words[bounded] ?? words[0];
      setActiveIndex(bounded);
      setLiveAnnouncement(`${headlinePrefix} ${word} ${headlineSuffix}`);
      onWordChange?.(word, bounded);
    },
    [headlinePrefix, headlineSuffix, onWordChange, words]
  );

  const togglePlayback = useCallback(() => {
    setIsPaused((prev) => {
      const next = !prev;
      setLiveAnnouncement(
        next ? "Headline word rotation paused." : "Headline word rotation resumed."
      );
      return next;
    });
  }, []);

  return (
    <section
      aria-labelledby={headingId}
      aria-describedby={descriptionId}
      className={cn(
        "relative w-full overflow-hidden border-b border-[#E6ECF5] bg-gradient-to-b from-[#F7FAFF] via-white to-white py-14 sm:py-20 lg:py-24",
        className
      )}
    >
      {/* Subtle ambient background accents (purely decorative) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 mx-auto h-72 max-w-4xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(49,85,217,0.12)_0%,rgba(98,80,232,0.06)_45%,transparent_72%)] blur-2xl"
      />

      <div className="container-x relative z-10 flex flex-col items-center text-center">
        {/* Announcement Badge */}
        {badge && (
          <div className="mb-6 inline-flex items-center">
            {badge.href ? (
              <Link
                href={badge.href}
                className="group inline-flex items-center gap-2 rounded-full border border-[#D5DEEC] bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#0A2645] shadow-xs backdrop-blur-xs transition-colors hover:border-[#3155D9]/40 hover:bg-[#F5F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155D9] focus-visible:ring-offset-2"
              >
                <Sparkles className="size-3.5 text-[#3155D9]" aria-hidden="true" />
                <span>{badge.label}</span>
                <ArrowRight
                  className="size-3.5 text-[#5B6B85] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D5DEEC] bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#0A2645] shadow-xs">
                <Sparkles className="size-3.5 text-[#3155D9]" aria-hidden="true" />
                <span>{badge.label}</span>
              </div>
            )}
          </div>
        )}

        {/* Main Headline with Rotating Word Slot */}
        <h1
          id={headingId}
          className="mx-auto max-w-4xl text-balance font-semibold tracking-[-0.03em] text-[#0A2645] text-4xl leading-[1.12] sm:text-5xl lg:text-6xl"
        >
          <span>{headlinePrefix} </span>

          {/* Screen-reader stable text so assistive tech reads a coherent heading without stutter */}
          <span className="sr-only">{currentWord}</span>

          {/* Visual animated slot */}
          <span
            aria-hidden="true"
            className="relative inline-grid align-baseline overflow-hidden rounded-xl bg-[#EEF2FF] px-3 py-0.5 text-[#3155D9] ring-1 ring-[#3155D9]/15"
          >
            {/* Invisible sizer keeps horizontal layout stable across word changes */}
            <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
              {longestWord}
            </span>

            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={currentWord}
                initial={
                  shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "55%" }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "-55%" }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="col-start-1 row-start-1 whitespace-nowrap bg-gradient-to-r from-[#3155D9] to-[#6250E8] bg-clip-text text-transparent"
              >
                {currentWord}
              </motion.span>
            </AnimatePresence>
          </span>

          <span> {headlineSuffix}</span>
        </h1>

        {/* Supporting Description */}
        <p
          id={descriptionId}
          className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-[#5B6B85] sm:text-lg"
        >
          {description}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {primaryCta.external ? (
            <a
              href={primaryCta.href}
              aria-label={primaryCta.ariaLabel ?? primaryCta.label}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3155D9] to-[#6250E8] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(49,85,217,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(49,85,217,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155D9] focus-visible:ring-offset-2"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={primaryCta.href}
              aria-label={primaryCta.ariaLabel ?? primaryCta.label}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3155D9] to-[#6250E8] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(49,85,217,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(49,85,217,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155D9] focus-visible:ring-offset-2"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}

          {secondaryCta.external ? (
            <a
              href={secondaryCta.href}
              aria-label={secondaryCta.ariaLabel ?? secondaryCta.label}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#D5DEEC] bg-white px-6 text-sm font-semibold text-[#0A2645] transition-colors hover:border-[#B4C4E0] hover:bg-[#F5F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155D9] focus-visible:ring-offset-2"
            >
              {secondaryCta.label}
            </a>
          ) : (
            <Link
              href={secondaryCta.href}
              aria-label={secondaryCta.ariaLabel ?? secondaryCta.label}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#D5DEEC] bg-white px-6 text-sm font-semibold text-[#0A2645] transition-colors hover:border-[#B4C4E0] hover:bg-[#F5F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155D9] focus-visible:ring-offset-2"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>

        {/* Interactive Word Selector + Accessible Motion Control */}
        {words.length > 1 && (
          <div
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Highlighted platform capabilities"
          >
            {words.map((word, index) => {
              const isSelected = index === safeIndex;
              return (
                <button
                  key={word}
                  type="button"
                  onClick={() => handleSelectWord(index)}
                  aria-pressed={isSelected}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155D9] focus-visible:ring-offset-2",
                    isSelected
                      ? "bg-[#0A2645] text-white shadow-xs"
                      : "bg-[#F5F8FC] text-[#5B6B85] hover:bg-[#E8EEF7] hover:text-[#0A2645]"
                  )}
                >
                  {word}
                </button>
              );
            })}

            {!shouldReduceMotion && (
              <button
                type="button"
                onClick={togglePlayback}
                aria-pressed={isPaused}
                aria-label={
                  isPaused ? "Resume rotating headline words" : "Pause rotating headline words"
                }
                className="inline-flex size-7 items-center justify-center rounded-full border border-[#D5DEEC] bg-white text-[#5B6B85] transition-colors hover:border-[#3155D9]/40 hover:text-[#0A2645] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155D9] focus-visible:ring-offset-2"
              >
                {isPaused ? (
                  <Play className="size-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="size-3.5" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        )}

        {/* Trust Metrics Bar */}
        {trustMetrics.length > 0 && (
          <dl className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-4 rounded-2xl border border-[#E6ECF5] bg-[#F9FBFF] px-6 py-4 sm:grid-cols-3 sm:gap-6">
            {trustMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-center justify-center gap-0.5"
              >
                <dt className="flex items-center gap-1.5 text-xs font-medium text-[#5B6B85]">
                  <CheckCircle2 className="size-3.5 text-[#0E9F78]" aria-hidden="true" />
                  <span>{metric.label}</span>
                </dt>
                <dd className="text-lg font-bold tracking-tight text-[#0A2645]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Security Assurance Line */}
        <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#5B6B85]">
          <ShieldCheck className="size-3.5 text-[#3155D9]" aria-hidden="true" />
          <span>256-bit encrypted · No password needed · Instant mobile OTP login</span>
        </p>

        {/* Polite live region for explicit user actions */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {liveAnnouncement}
        </div>
      </div>
    </section>
  );
}

/**
 * Accessible skeleton placeholder matching HeroSectionWithRotatingWords dimensions
 * for Suspense boundaries.
 */
export function HeroSectionSkeleton({ className }: { className?: string }) {
  return (
    <section
      role="status"
      aria-label="Loading hero section"
      className={cn(
        "w-full border-b border-[#E6ECF5] bg-gradient-to-b from-[#F7FAFF] to-white py-14 sm:py-20 lg:py-24",
        className
      )}
    >
      <div className="container-x flex flex-col items-center text-center">
        <div className="mb-6 h-7 w-64 animate-pulse rounded-full bg-[#E8EEF7]" />
        <div className="h-12 w-full max-w-2xl animate-pulse rounded-xl bg-[#E8EEF7] sm:h-14" />
        <div className="mt-3 h-12 w-4/5 max-w-xl animate-pulse rounded-xl bg-[#EEF2FF] sm:h-14" />
        <div className="mt-5 h-5 w-full max-w-xl animate-pulse rounded-md bg-[#F1F5FA]" />
        <div className="mt-2 h-5 w-2/3 max-w-md animate-pulse rounded-md bg-[#F1F5FA]" />
        <div className="mt-8 flex gap-3">
          <div className="h-11 w-40 animate-pulse rounded-full bg-[#DCE4F4]" />
          <div className="h-11 w-36 animate-pulse rounded-full bg-[#EEF2F9]" />
        </div>
        <div className="mt-10 h-20 w-full max-w-2xl animate-pulse rounded-2xl bg-[#F5F8FC]" />
        <span className="sr-only">Loading Zobay Ledgers hero section...</span>
      </div>
    </section>
  );
}

interface HeroErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface HeroErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Production ErrorBoundary wrapping the hero block so any unexpected runtime
 * failure degrades gracefully without breaking the rest of the landing page.
 */
export class HeroSectionErrorBoundary extends Component<
  HeroErrorBoundaryProps,
  HeroErrorBoundaryState
> {
  public override state: HeroErrorBoundaryState = {
    hasError: false,
    errorMessage: "",
  };

  public static getDerivedStateFromError(error: Error): HeroErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || "Unexpected rendering error.",
    };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.props.onError?.(error, errorInfo);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: "" });
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <section
          role="alert"
          aria-live="assertive"
          className="w-full border-b border-[#E6ECF5] bg-[#FFF8F6] py-14"
        >
          <div className="container-x flex flex-col items-center text-center">
            <div className="mb-3 inline-flex size-10 items-center justify-center rounded-full bg-[#FFE4DE] text-[#C83E2B]">
              <AlertTriangle className="size-5" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-semibold text-[#0A2645]">
              {this.props.fallbackTitle ?? "Unable to load the hero section"}
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#5B6B85]">
              {this.state.errorMessage}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 rounded-full bg-[#0A2645] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#12365E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155D9] focus-visible:ring-offset-2"
              >
                <RefreshCw className="size-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
              <a
                href={appRoute("/register")}
                className="inline-flex items-center gap-2 rounded-full border border-[#D5DEEC] bg-white px-5 py-2.5 text-xs font-semibold text-[#0A2645] transition-colors hover:bg-[#F5F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155D9] focus-visible:ring-offset-2"
              >
                <span>Get Started Free</span>
              </a>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}

export default HeroSectionWithRotatingWords;
