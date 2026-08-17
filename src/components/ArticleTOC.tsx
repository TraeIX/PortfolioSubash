"use client";

import { useEffect, useState } from 'react';
import { pad2 } from '@/lib/blog';

/**
 * Sticky table of contents for article pages (desktop only — hidden below lg).
 * The active section is tracked the same way as the header scroll-spy:
 * the last section whose top crosses the ~35% viewport line, with a scroll
 * listener + 600ms poll fallback so it can never desync.
 * Anchor clicks are handled by SmoothScroll (Lenis), which respects the
 * sections' scroll-margin.
 */
export default function ArticleTOC({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (items.length === 0) return;
    const ids = items.map((i) => i.id);

    let raf = 0;
    let lastActive = '';

    // Same robustness pattern as the rest of the site: scroll events are
    // rAF-throttled (cheap, only writes when the active section changes),
    // with an immediate check + 600ms poll so it can never desync.
    const compute = () => {
      const line = window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (current !== lastActive) {
        lastActive = current;
        setActive(current);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };

    const init = window.setTimeout(compute, 0);
    const interval = window.setInterval(compute, 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(init);
      window.clearInterval(interval);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  return (
    <nav aria-label="Table of contents" className="hidden lg:block">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-6">
        Contents
      </p>
      <ul className="space-y-3.5">
        {items.map((item, i) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`toc-link flex items-baseline gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                  isActive
                    ? 'is-active'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <span className={isActive ? 'text-emerald-700' : 'text-neutral-400'}>
                  {pad2(i + 1)}
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
