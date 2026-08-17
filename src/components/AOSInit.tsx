"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

/**
 * Boots AOS (Animate On Scroll) once for the whole app and keeps it in sync
 * with App Router navigations.
 *
 * - Defaults are tuned to the site's calm, premium motion: 600ms, ease-out-cubic,
 *   a modest 80px trigger offset, and `once` so elements animate a single time.
 * - Reduced-motion users skip AOS entirely (content is shown statically by the
 *   `prefers-reduced-motion` CSS in globals.css).
 * - Every route change re-collects freshly mounted `[data-aos]` elements so
 *   animations re-arm on client-side navigations (AOS's MutationObserver also
 *   catches them, this is a deterministic fallback).
 */
export default function AOSInit() {
  const pathname = usePathname();
  const initialized = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (initialized.current) return;
    initialized.current = true;

    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      offset: 80,
      once: true,
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    AOS.refreshHard();
  }, [pathname]);

  return null;
}