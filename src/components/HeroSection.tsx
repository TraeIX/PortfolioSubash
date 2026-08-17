"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Scroll-driven motion, updated in a single rAF loop:
 * - Hero: headline drifts upward + fades as you leave.
 * - [data-parallax]: images drift vertically (subtle, clamped to avoid edges).
 * - [data-parallax-x]: project titles drift horizontally (one featured section).
 * Only touches the DOM when the scroll position actually changes.
 */
function useScrollEffects() {
  const heroRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const yEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
    const xEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax-x]'));

    let raf = 0;
    let lastY = -1;

    const update = () => {
      const y = window.scrollY;

      if (y !== lastY) {
        lastY = y;
        const vh = window.innerHeight || document.documentElement.clientHeight;

        // Hero — headline drifts up + fades.
        const hero = heroRef.current;
        if (hero) {
          const p = Math.min(1, Math.max(0, y / hero.offsetHeight));
          if (headlineRef.current) {
            headlineRef.current.style.transform = `translate3d(0, ${-p * 60}px, 0)`;
            headlineRef.current.style.opacity = String(1 - p * 0.45);
          }
        }

        // Parallax — images drift vertically, project titles drift horizontally.
        const mid = vh / 2;
        for (const el of yEls) {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -80 || rect.top > vh + 80) continue;
          const off =
            (rect.top + rect.height / 2 - mid) * (Number(el.dataset.parallax) || 0.05);
          const range = rect.height * 0.04;
          el.style.setProperty('--py', `${Math.max(-range, Math.min(range, off))}px`);
        }
        for (const el of xEls) {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -80 || rect.top > vh + 80) continue;
          const off =
            (rect.top + rect.height / 2 - mid) * (Number(el.dataset.parallaxX) || 0.04);
          el.style.setProperty('--px', `${Math.max(-16, Math.min(16, off))}px`);
        }
      }

      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  return { heroRef, headlineRef };
}

export default function HeroSection() {
  const { heroRef, headlineRef } = useScrollEffects();

  // Live Kathmandu time — ticks every second once mounted (no SSR mismatch).
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative pt-12 md:pt-20 pb-24 md:pb-36">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-14 md:mb-24">
        <span className="animate-fade-up">Portfolio — 2026</span>
        <span className="animate-fade-up [animation-delay:60ms] hidden sm:block">Kathmandu, Nepal</span>
      </div>

      <div className="grid md:grid-cols-12 gap-x-10 gap-y-12 items-start">
        {/* @container + min-w-0: the headline scales with its column (cqw),
            not the viewport, so SOLUTIONS. always fits without overflowing */}
        <div className="md:col-span-8 min-w-0 @container">
          {/* Editorial byline — the credited author above the headline,
              name in display type, role in mono, joined by a hairline. */}
          <div className="animate-fade-up mb-7 flex flex-wrap items-baseline gap-x-4 gap-y-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700">
              01 — Introduction
            </span>
            <span
              className="hidden sm:block h-px flex-1 min-w-10 self-center bg-neutral-300"
              aria-hidden="true"
            />
            <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="display uppercase text-lg md:text-xl text-neutral-900 tracking-tight">
                Subash Chaudhary
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                IT Support · Web Developer
              </span>
            </span>
          </div>
          <div ref={headlineRef} className="will-change-transform">
            <h1 className="display uppercase text-[clamp(2.25rem,13.5cqw,6rem)] text-neutral-900">
              <span className="line-mask block">
                <span className="hero-line-rise block">I Build</span>
              </span>
              <span className="line-mask block">
                <span className="hero-line-rise block" style={{ animationDelay: '70ms' }}>
                  Digital
                </span>
              </span>
              <span className="line-mask block">
                <span className="hero-line-rise block" style={{ animationDelay: '140ms' }}>
                  Solutions<span className="text-emerald-600">.</span>
                </span>
              </span>
            </h1>
          </div>
        </div>
        <div className="md:col-span-4 flex md:justify-end">
          <div className="animate-hero-visual [animation-delay:220ms] md:mt-12 flex flex-col items-center md:items-end gap-8 md:gap-10">
            {/* Rotating status ring — the site's identity as a slow orbit of
                mono text around a static emerald asterisk. Decorative, so it
                is hidden from screen readers; the facts it repeats are in the
                copy around it. */}
            <div className="relative w-36 h-36 md:w-44 md:h-44" aria-hidden="true">
              <svg viewBox="0 0 100 100" className="w-full h-full ring-spin">
                <defs>
                  <path
                    id="hero-ring"
                    d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                </defs>
                <text
                  textLength="232"
                  lengthAdjust="spacingAndGlyphs"
                  fontSize="8"
                  letterSpacing="1"
                  className="fill-neutral-400 font-mono"
                >
                  <textPath href="#hero-ring">
                    IT SUPPORT · WEB DEVELOPMENT · KATHMANDU · NEPAL · 2026 ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="display text-3xl md:text-4xl leading-none text-emerald-600">
                  *
                </span>
              </span>
            </div>

            {/* Live local time — a functional systems detail: it tells
                international clients what hour it is in Kathmandu right now. */}
            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                Kathmandu — NPT
              </p>
              <p className="font-mono text-xl md:text-2xl tracking-tight text-neutral-900 mt-2 tabular-nums">
                {time ?? "--:--:--"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-28 grid md:grid-cols-12 gap-y-12">
        <div className="md:col-span-6 md:col-start-3">
          <p className="animate-fade-up-md [animation-delay:80ms] text-neutral-600 text-base md:text-lg leading-relaxed max-w-md">
            IT Support Specialist &amp; Web Developer based in Kathmandu — I keep systems running
            smoothly and craft clear, dependable digital experiences for businesses.
          </p>
          <div className="animate-fade-up-sm [animation-delay:160ms] flex flex-wrap items-center gap-7 mt-10">
            <a
              href="#work"
              className="btn-lift inline-flex items-center gap-2.5 bg-[#24292e] text-white px-7 py-3.5 text-sm font-medium"
            >
              View Selected Work <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="group u-link inline-flex items-center gap-2 text-sm font-medium text-neutral-900 hover:text-neutral-950"
            >
              Let&apos;s Talk
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <div className="md:col-span-3 flex md:flex-col justify-end items-start md:items-end gap-2">
          <p className="animate-fade-up-sm [animation-delay:220ms] font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 text-right leading-relaxed">
            Scroll
            <br />
            ↓
          </p>
        </div>
      </div>
    </section>
  );
}
