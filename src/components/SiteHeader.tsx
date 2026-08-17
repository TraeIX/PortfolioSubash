"use client";

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

// Section anchors tracked by the scroll-spy on the homepage. Contact is a page
// now, so it stays out of the scroll-spy (it never highlights via scroll).
const sectionIds = ['about', 'work', 'experience', 'testimonials', 'faq'];

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    const init = window.setTimeout(onScroll, 0);
    const interval = window.setInterval(onScroll, 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(init);
      window.clearInterval(interval);
      window.removeEventListener('scroll', onScroll);
    };
  }, [threshold]);

  return scrolled;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight / 3;
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const init = window.setTimeout(onScroll, 0);
    const interval = window.setInterval(onScroll, 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.clearTimeout(init);
      window.clearInterval(interval);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return active;
}

export default function SiteHeader({ mode = 'home' }: { mode?: 'home' | 'contact' }) {
  const scrolled = useScrolled();
  const activeSection = useActiveSection(sectionIds);
  const pathname = usePathname();
  const isContact = mode === 'contact' || pathname === '/contact';
  const isBlog = pathname.startsWith('/blog');
  // On the contact/blog pages the nav points back to homepage sections;
  // Contact and Blog are pages themselves, so they're the active item there.
  const active = isContact ? 'contact' : isBlog ? 'blog' : activeSection;
  const toHref = (href: string) =>
    (isContact || isBlog) && href.startsWith('#') ? `/${href}` : href;

  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Scroll lock + Escape-to-close + focus management while the menu is open.
  useEffect(() => {
    if (!menuOpen) return;

    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } })
      .__lenis;
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      toggleRef.current?.focus();
    };
  }, [menuOpen]);

  // Keep Tab focus inside the menu while it's open.
  const handleOverlayKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const focusables = overlayRef.current?.querySelectorAll<HTMLElement>('a[href], button');
    if (!focusables || focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  // Close the menu and, for in-page section anchors, resume the scroll AFTER
  // the menu releases the scroll lock. Lenis's own anchor handler runs while
  // the menu is still stopping scroll (lenis.scrollTo early-returns when
  // stopped), so this retries with force once the menu has closed.
  const closeMenu = (href?: string) => {
    setMenuOpen(false);
    if (href && href.startsWith('#')) {
      const lenis = (window as unknown as {
        __lenis?: { scrollTo: (target: unknown, opts?: { force?: boolean }) => void };
      }).__lenis;
      const el = document.querySelector(href);
      if (lenis && el) {
        setTimeout(() => lenis.scrollTo(el as HTMLElement, { force: true }), 0);
      }
    }
  };

  const linkClasses = (isActive: boolean) =>
    `group flex items-baseline justify-between border-b border-neutral-200 py-5 transition-all duration-300 ${
      menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
    }`;

  // The overlay must NOT live inside <header>: the header's backdrop-blur
  // creates a containing block for position:fixed descendants, which would
  // trap the full-screen menu to the header's box. It sits as a sibling.
  return (
    <>
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-[background-color,border-color] duration-300 ${
        scrolled ? 'bg-background/95 border-neutral-200/80' : 'bg-background/80 border-neutral-200/60'
      }`}
    >
      <div
        className={`max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between transition-[height] duration-300 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        <a
          href={isContact ? '/' : '#home'}
          className="text-lg font-bold tracking-tight text-neutral-900"
        >
          Subash<span className="text-emerald-600">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-9">
          {navItems.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.label}
                href={toHref(item.href)}
                aria-current={isActive ? 'true' : undefined}
                className={`nav-link text-sm transition-colors duration-200 ${
                  isActive ? 'active text-neutral-900' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Available
          </div>
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="md:hidden -mr-2.5 w-11 h-11 flex items-center justify-center text-neutral-600 transition-colors duration-200 hover:text-neutral-900 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>

    {/* Mobile menu — full-screen editorial overlay, mobile only. Lives OUTSIDE
        <header>: the header's backdrop-blur creates a containing block for
        position:fixed descendants, which would trap the full-screen menu to
        the header's box. */}
      <div
        ref={overlayRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
        data-lenis-prevent
        onKeyDown={handleOverlayKeyDown}
        className={`fixed inset-0 z-[60] md:hidden flex flex-col bg-background transition-all duration-300 ease-[var(--ease-premium)] overflow-y-auto ${
          menuOpen
            ? 'opacity-100 translate-y-0 visible'
            : 'opacity-0 translate-y-4 invisible pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 shrink-0">
          <a
            href={isContact ? '/' : '#home'}
            onClick={() => closeMenu(isContact ? undefined : '#home')}
            className="text-lg font-bold tracking-tight text-neutral-900"
          >
            Subash<span className="text-emerald-600">.</span>
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 transition-colors duration-200 hover:text-neutral-900 hover:border-neutral-400 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Menu"
          className={`flex-1 w-full max-w-3xl mx-auto px-6 flex flex-col justify-center transition-opacity duration-300 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {navItems.map((item, i) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.label}
                href={toHref(item.href)}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => closeMenu(toHref(item.href))}
                style={{ transitionDelay: menuOpen ? `${80 + i * 45}ms` : '0ms' }}
                className={linkClasses(isActive)}
              >
                <span className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-[10px] tracking-[0.2em] ${
                      isActive ? 'text-emerald-700' : 'text-neutral-400'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`display uppercase text-[clamp(2rem,9vw,3.5rem)] transition-colors duration-200 ${
                      isActive
                        ? 'text-emerald-700'
                        : 'text-neutral-900 group-hover:text-emerald-700'
                    }`}
                  >
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight
                  className={`w-5 h-5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isActive ? 'text-emerald-700' : 'text-neutral-400 group-hover:text-emerald-700'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <div className="px-6 pb-8 pt-5 border-t border-neutral-200 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 shrink-0">
          <span>Kathmandu / Nepal</span>
          <span className="text-emerald-700">Available — 2026</span>
        </div>
      </div>
    </>
  );
}
