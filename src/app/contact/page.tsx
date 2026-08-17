"use client";

import { useActionState, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import CustomCursor from "@/components/CustomCursor";
import { SITE_EMAIL } from "@/lib/site";
import { sendInquiry } from "./actions";

const projectTypes = ['Website', 'Web application', 'IT support / systems', 'Something else'];
const budgets = ['Under $1,000', '$1,000 — $5,000', '$5,000 — $15,000', '$15,000+', 'Not sure yet'];
const timelines = ['ASAP', '1 — 2 months', '3+ months', 'Just exploring'];

type FieldKey = 'name' | 'email' | 'type' | 'message' | 'budget' | 'timeline';

function FieldRow({
  num,
  label,
  fieldId,
  error,
  delay,
  children,
}: {
  num: string;
  label: string;
  fieldId: string;
  error?: string;
  delay: number;
  children: ReactNode;
}) {
  return (
    <Reveal delay={delay} className="mb-12 md:mb-16">
      <div className={`c-field ${error ? 'is-error' : ''}`}>
        <div className="grid md:grid-cols-12 gap-x-8 items-baseline">
          <div className="md:col-span-3">
            <label
              htmlFor={fieldId}
              className="c-field__num font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500"
            >
              {num} / {label}
            </label>
          </div>
          <div className="md:col-span-9">{children}</div>
        </div>
        <div className="c-field__rule" aria-hidden="true" />
        {error ? (
          <p id={`err-${fieldId}`} role="alert" className="c-field__error">
            {error}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

export default function ContactPage() {
  const [values, setValues] = useState<Record<FieldKey, string>>({
    name: '',
    email: '',
    type: '',
    message: '',
    budget: '',
    timeline: '',
  });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});

  // Server submission: the web3forms access key lives server-side (actions.ts).
  const [state, formAction, isPending] = useActionState(sendInquiry, null);
  const sent = state?.ok === true;
  const serverError = state && !state.ok ? state.error : undefined;

  // Surface a server-side validation failure on the right field. React's
  // documented "adjusting state during render" pattern — the guard makes it
  // converge, so it renders once and never loops.
  if (state && !state.ok && state.field && !errors[state.field]) {
    setErrors((e) => ({ ...e, [state.field as FieldKey]: state.error }));
  }

  const handleChange = (key: FieldKey, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const autoGrow = (el: HTMLTextAreaElement) => {
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const next: Partial<Record<FieldKey, string>> = {};

    if (!values.name.trim()) {
      next.name = 'Please tell me your name';
    }

    if (!values.email.trim()) {
      next.email = 'Please enter your email';
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      next.email = 'That email does not look right';
    }

    setErrors(next);

    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0] as FieldKey;
      document.getElementById(firstKey)?.focus();
      return;
    }

    formAction(new FormData(e.currentTarget));
  };

  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-neutral-900 selection:text-white">
      <SiteHeader mode="contact" />

      <main className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 pt-12 md:pt-20">
          <span className="animate-fade-up">Inquiry — 2026</span>
          <span className="animate-fade-up [animation-delay:60ms] hidden sm:block">Kathmandu, Nepal</span>
        </div>

        <div className="@container min-w-0 mt-12 md:mt-16">
          <Reveal line>
            <h1 className="display uppercase text-[clamp(2.75rem,12cqw,8.5rem)] text-neutral-900">
              Contact
            </h1>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <p className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-lg mt-10 md:mt-12">
            Have a project in mind? Let&apos;s make something clear, useful, and considered.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-x-10 mt-20 md:mt-28">
          <div className="lg:col-span-8 lg:col-start-2 min-w-0 @container">
            {sent ? (
              <div className="pb-28 md:pb-36">
                <Reveal line delay={80}>
                  <h2 className="display uppercase text-[clamp(2.25rem,11cqw,7rem)] text-neutral-900">
                    Thank You<span className="text-emerald-600">.</span>
                  </h2>
                </Reveal>
                <Reveal delay={160}>
                  <p className="text-neutral-600 text-base md:text-lg leading-relaxed mt-10 max-w-md">
                    Your message has been received. I&apos;ll get back to you shortly.
                  </p>
                </Reveal>
                <Reveal delay={240}>
                  <Link
                    href="/"
                    className="group u-link inline-flex items-center gap-2.5 mt-12 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-900 hover:text-emerald-700 transition-colors"
                  >
                    Back to portfolio
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="pb-28 md:pb-36">
                <FieldRow num="01" label="Your Name" fieldId="name" error={errors.name} delay={120}>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className="c-field__input"
                  />
                </FieldRow>

                <FieldRow num="02" label="Email" fieldId="email" error={errors.email} delay={180}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className="c-field__input"
                  />
                </FieldRow>

                <FieldRow num="03" label="Project Type" fieldId="type" delay={240}>
                  <div className="c-select">
                    <select
                      id="type"
                      name="type"
                      value={values.type}
                      onChange={(e) => handleChange('type', e.target.value)}
                      className={`c-field__input c-field__select ${values.type ? '' : 'c-field__select--empty'}`}
                    >
                      <option value="" disabled>
                        Select…
                      </option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </FieldRow>

                <FieldRow num="04" label="Tell Me About It" fieldId="message" delay={300}>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      handleChange('message', e.target.value);
                      autoGrow(e.target);
                    }}
                    placeholder="Goals, scope, timeline — anything that helps me understand the project."
                    className="c-field__input c-field__textarea"
                  />
                </FieldRow>

                <FieldRow num="05" label="Budget" fieldId="budget" delay={360}>
                  <div className="c-select">
                    <select
                      id="budget"
                      name="budget"
                      value={values.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      className={`c-field__input c-field__select ${values.budget ? '' : 'c-field__select--empty'}`}
                    >
                      <option value="" disabled>
                        Select…
                      </option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </FieldRow>

                <FieldRow num="06" label="Timeline" fieldId="timeline" delay={420}>
                  <div className="c-select">
                    <select
                      id="timeline"
                      name="timeline"
                      value={values.timeline}
                      onChange={(e) => handleChange('timeline', e.target.value)}
                      className={`c-field__input c-field__select ${values.timeline ? '' : 'c-field__select--empty'}`}
                    >
                      <option value="" disabled>
                        Select…
                      </option>
                      {timelines.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </FieldRow>

                <Reveal delay={480} className="mt-14 md:mt-16">
                  <div className="grid md:grid-cols-12 gap-x-8">
                    <div className="md:col-span-9 md:col-start-4">
                      {serverError ? (
                        <p role="alert" className="c-field__error mb-4">
                          {serverError}
                        </p>
                      ) : null}
                      <button type="submit" disabled={isPending} className="c-send group">
                        <span>{isPending ? 'Sending…' : 'Send Inquiry'}</span>
                        <ArrowRight className="c-send__arrow w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              </form>
            )}
          </div>

          <aside className="hidden lg:block lg:col-span-3 lg:col-start-10">
            <div className="space-y-10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                  Email
                </p>
                <a
                  href={`mailto:${SITE_EMAIL}`}
                  className="u-link text-sm font-medium text-neutral-900 hover:text-emerald-700 transition-colors"
                >
                  {SITE_EMAIL}
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                  Based in
                </p>
                <p className="text-sm font-medium text-neutral-900">Kathmandu, Nepal</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                  Response
                </p>
                <p className="text-sm font-medium text-neutral-900">Within 48 hours</p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter mode="contact" />

      <CustomCursor />
    </div>
  );
}
