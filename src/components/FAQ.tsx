"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";

const faqs = [
  {
    id: "services",
    question: "What services do you offer?",
    answer:
      "I provide IT support services including system troubleshooting, network setup and maintenance, and remote assistance. On the web development side, I build responsive websites and web applications using modern technologies like React, Next.js, PHP, and WordPress, focused on clean code, performance, and maintainability.",
  },
  {
    id: "international",
    question: "Do you work with businesses outside Nepal?",
    answer:
      "Yes. I work remotely with clients worldwide. Communication happens via email, video calls, and async tools. Timezone differences are managed through clear schedules and documented handoffs. All deliverables are provided digitally.",
  },
  {
    id: "timeline",
    question: "How long does a typical project take?",
    answer:
      "Timelines vary by scope. A standard business website typically takes 4–8 weeks from discovery to launch. Larger web applications or complex IT infrastructure projects can take several months. I provide a detailed timeline estimate after the initial consultation.",
  },
  {
    id: "maintenance",
    question: "Can you maintain a website after development?",
    answer:
      "Yes. I offer ongoing maintenance retainers covering security updates, plugin/dependency updates, backups, monitoring, and minor content changes. For clients who prefer autonomy, I also provide documentation and training so your team can handle routine updates internally.",
  },
  {
    id: "start",
    question: "How can I start a project with you?",
    answer:
      "The easiest way is to send an inquiry through the contact page. Share a brief overview of your goals, timeline, and budget range. I'll review and respond within 48 hours to schedule a discovery call where we can discuss the project in detail and outline next steps.",
  },
];

export default function FAQ() {
  // First question open by default — invites the interaction instead of
  // hiding it behind a guess.
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 md:py-32 border-t border-neutral-200/60">
      <Reveal>
        <SectionLabel num="07" title="FAQ" />
      </Reveal>

      <div className="grid md:grid-cols-12 gap-x-16 gap-y-14">
        {/* Sticky intro — same editorial rhythm as the Process section */}
        <div className="md:col-span-4">
          <div className="md:sticky md:top-24">
            <Reveal line delay={40}>
              <h2 className="display text-[clamp(1.75rem,3.2vw,2.5rem)] text-neutral-900">
                Frequently Asked Questions
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed mt-6 max-w-sm">
                Common questions about working with me. If yours isn&apos;t here,
                ask directly — I reply within 48 hours.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <Link
                href="/contact"
                className="group u-link inline-flex items-center gap-2 mt-8 text-sm font-medium text-neutral-900 transition-colors"
              >
                Ask a question
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Accordion */}
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <div className="h-px bg-neutral-200/60" aria-hidden="true" />
          </Reveal>
          <div role="region" aria-label="Frequently asked questions">
            {faqs.map((faq, index) => (
              <Reveal key={faq.id} delay={index * 60} className="reveal-soft">
                <FAQItem
                  faq={faq}
                  index={index + 1}
                  isOpen={openId === faq.id}
                  onToggle={() => toggle(faq.id)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: { id: string; question: string; answer: string };
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const answerId = `faq-answer-${faq.id}`;
  const buttonId = `faq-button-${faq.id}`;

  return (
    <div className="border-b border-neutral-200/60 last:border-0">
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={onToggle}
        className="group w-full py-7 md:py-9 grid grid-cols-12 gap-x-4 md:gap-x-6 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        {/* Index — big light figure like the Process steps, emerald when open */}
        <span
          aria-hidden="true"
          className={`col-span-2 md:col-span-1 font-mono text-2xl md:text-3xl tracking-tight transition-colors duration-300 ease-[var(--ease-premium)] ${
            isOpen ? "text-emerald-700" : "text-neutral-300 group-hover:text-neutral-500"
          }`}
        >
          {String(index).padStart(2, "0")}
        </span>

        {/* Question + emerald rule that draws out when open */}
        <span className="col-span-8 md:col-span-10 min-w-0 pt-0.5 md:pt-1">
          <span
            className={`block text-base md:text-lg font-medium tracking-tight transition-colors duration-300 ease-[var(--ease-premium)] ${
              isOpen ? "text-emerald-700" : "text-neutral-900 group-hover:text-neutral-950"
            }`}
          >
            {faq.question}
          </span>
          <span
            aria-hidden="true"
            className={`block h-px mt-3 bg-emerald-600 transition-all duration-500 ease-[var(--ease-premium)] ${
              isOpen ? "w-full opacity-100" : "w-0 opacity-0"
            }`}
          />
        </span>

        {/* Plus → × on open */}
        <span
          aria-hidden="true"
          className="col-span-2 md:col-span-1 flex justify-end pt-0.5 md:pt-1 text-neutral-400 group-hover:text-emerald-700 transition-colors duration-300"
        >
          <Plus
            className={`w-5 h-5 transition-transform duration-500 ease-[var(--ease-premium)] ${
              isOpen ? "rotate-45 text-emerald-700" : ""
            }`}
            strokeWidth={1.5}
          />
        </span>
      </button>

      {/* Answer — grid-rows animation gives true auto-height, no hardcoded max */}
      <div
        id={answerId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-premium)] ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 pb-8 md:pb-10">
            <span className="col-span-2 md:col-span-1" aria-hidden="true" />
            <div className="col-span-10 md:col-span-11 border-l-2 border-emerald-600/70 pl-5 md:pl-6">
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-2xl">
                {faq.answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
