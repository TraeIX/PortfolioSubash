import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";

const steps = [
  {
    title: "Discover",
    desc: "A short conversation about your goals, users and constraints. I ask the questions that shape the brief.",
  },
  {
    title: "Define",
    desc: "Scope, timeline and deliverables agreed in writing. You know exactly what ships, when, and for how much.",
  },
  {
    title: "Build",
    desc: "Design and development in focused iterations. You review real work at every milestone — no surprises at the end.",
  },
  {
    title: "Launch & support",
    desc: "Deploy, monitor and hand over with documentation. I stay available for the fixes and follow-ups that come after.",
  },
];

/**
 * 05 / Process — a sticky editorial intro on the left, the four steps as a
 * numbered index on the right. Hairlines and mono numbers only, consistent
 * with the rest of the page.
 */
export default function ProcessSection() {
  return (
    <section id="process" className="py-24 md:py-36 border-t border-neutral-200/60">
      <Reveal>
        <SectionLabel num="05" title="Process" />
      </Reveal>

      <div className="grid md:grid-cols-12 gap-x-16 gap-y-14">
        {/* Sticky intro */}
        <div className="md:col-span-4">
          <div className="md:sticky md:top-24">
            <Reveal line delay={60}>
              <h2 className="display text-[clamp(1.75rem,3.2vw,2.5rem)] text-neutral-900">
                How we work
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed mt-6 max-w-sm">
                A clear process keeps every project predictable. You always know
                what is happening, what comes next, and what it costs.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <Link
                href="/contact"
                className="group u-link inline-flex items-center gap-2 mt-8 text-sm font-medium text-neutral-900 transition-colors"
              >
                Start a project
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Steps */}
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <div className="h-px bg-neutral-200/60" aria-hidden="true" />
          </Reveal>
          <div>
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 70} className="reveal-soft">
                <div className="grid grid-cols-12 gap-x-6 py-10 md:py-12">
                  <div className="col-span-2 md:col-span-1">
                    <span className="font-mono text-2xl md:text-3xl tracking-tight text-neutral-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="col-span-10 md:col-span-11 md:flex md:items-baseline md:gap-10">
                    <h3 className="uppercase text-base md:text-[17px] font-medium tracking-tight text-neutral-900 md:w-48 shrink-0">
                      {step.title}
                    </h3>
                    <p className="text-sm text-neutral-500 leading-relaxed mt-3 md:mt-0 max-w-md">
                      {step.desc}
                    </p>
                  </div>
                </div>
                {i < steps.length - 1 ? (
                  <div className="h-px bg-neutral-200/60" aria-hidden="true" />
                ) : null}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
