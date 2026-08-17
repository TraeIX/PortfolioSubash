"use client";

import React from "react";

/**
 * Scroll reveal powered by AOS (Animate On Scroll).
 *
 * Renders `data-aos` attributes that AOS observes; AOS toggles `.aos-animate`
 * when the element scrolls into view. Two custom animations (defined in
 * globals.css) preserve the site's editorial feel:
 * - `site-fade-up` — subtle rise + fade for standard content.
 * - `reveal-line`  — masked line reveal for editorial headings (the text rises
 *   out of an overflow-hidden mask instead of fading the whole box).
 *
 * Delays are applied as an inline transition-delay so any value works
 * (AOS's own CSS only knows 50ms steps).
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  line = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  line?: boolean;
}) {
  if (line) {
    return (
      <div data-aos="reveal-line" className={`reveal-line ${className}`}>
        <div
          className="reveal-line__inner"
          style={delay ? { transitionDelay: `${delay}ms` } : undefined}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      data-aos="site-fade-up"
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}