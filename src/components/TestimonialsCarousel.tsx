"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";

// TODO: Replace the placeholder quotes and names below with real testimonials
// from actual clients (name, role, company). The design is ready for them.
const testimonials = [
  {
    quote: 'Subash is reliable, professional and delivers high-quality work. He solved our issues quickly and explained everything clearly.',
    name: 'John Doe',
    role: 'CEO, TechStart',
  },
  {
    quote: 'Great attention to detail and excellent communication. Highly recommend working with Subash!',
    name: 'Sarah Wilson',
    role: 'Product Manager',
  },
  {
    quote: 'He helped me fix complex network issues and set up everything perfectly. Will work together again!',
    name: 'Michael Brown',
    role: 'Founder, DevSolutions',
  },
];

export default function TestimonialsCarousel() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const testimonialsRef = useRef<HTMLElement | null>(null);
  const lastNavRef = useRef(0);

  const goToTestimonial = (next: boolean) => {
    lastNavRef.current = Date.now(); // reset the auto-advance dwell
    setTestimonialIdx((i) =>
      next ? (i + 1) % testimonials.length : (i - 1 + testimonials.length) % testimonials.length
    );
  };
  const nextTestimonial = () => goToTestimonial(true);
  const prevTestimonial = () => goToTestimonial(false);

// Auto-advance testimonials every 8s while the section is on screen, and only
// after 8s of no manual interaction (so a click never feels hijacked). The
// 1s tick checks the section's rect directly — no event listeners to depend on.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      const el = testimonialsRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const onScreen = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
      if (onScreen && Date.now() - lastNavRef.current >= 8000) {
        lastNavRef.current = Date.now(); // keep the 8s dwell between auto-advances
        setTestimonialIdx((i) => (i + 1) % testimonials.length);
      }
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="testimonials" ref={testimonialsRef} className="py-24 md:py-36 border-t border-neutral-200/60">
      <Reveal>
        <SectionLabel num="06" title="Testimonials" />
      </Reveal>
      <Reveal delay={80}>
        <div className="relative max-w-3xl">
          {/* Chrome (counter + arrows) stays put; only the quotes glide */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-neutral-400">
              {String(testimonialIdx + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:bg-foreground hover:text-background hover:border-neutral-900 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:bg-foreground hover:text-background hover:border-neutral-900 transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          {/* All testimonials sit side by side; the track translates on a GPU
              transform so auto and manual navigation glide identically */}
          <div className="overflow-hidden">
            <div
              className="flex testi-track"
              style={{ transform: `translate3d(-${testimonialIdx * 100}%, 0, 0)` }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={t.name}
                  aria-hidden={i !== testimonialIdx}
                  className="w-full shrink-0 min-h-[290px] sm:min-h-[260px]"
                >
                  <span
                    className="block font-mono text-sm tracking-[0.2em] text-emerald-600 mt-8"
                    aria-hidden="true"
                  >
                    &ldquo; TESTIMONIAL
                  </span>
                  <blockquote className="text-xl md:text-2xl font-medium tracking-tight text-neutral-900 leading-snug mt-2">
                    {t.quote}
                  </blockquote>
                  <div className="flex items-center gap-4 mt-10">
                    <span
                      className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        {t.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                    </span>
                    <div>
                      <p className="font-semibold text-sm text-neutral-900">{t.name}</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-0.5">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Screen-reader announcement of the active testimonial */}
          <p className="sr-only" aria-live="polite">
            {testimonials[testimonialIdx].name}: {testimonials[testimonialIdx].quote}
          </p>
        </div>
      </Reveal>
      <div className="flex justify-center gap-2 mt-10">
        {testimonials.map((t, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              lastNavRef.current = Date.now(); // manual nav resets the 8s auto-advance dwell
              setTestimonialIdx(i);
            }}
            aria-label={`Go to testimonial ${i + 1}`}
            aria-current={i === testimonialIdx ? 'true' : undefined}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === testimonialIdx ? 'w-6 bg-neutral-900' : 'w-2 bg-neutral-300 hover:bg-neutral-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
