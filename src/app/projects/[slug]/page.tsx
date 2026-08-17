import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CustomCursor from '@/components/CustomCursor';
import Reveal from '@/components/Reveal';
import ProjectMockup from '@/components/ProjectMockup';
import ArticleTOC from '@/components/ArticleTOC';
import { projects } from '@/data/projects';
import { SITE_URL, SITE_NAME } from '@/lib/site';
import {
  getProjectBySlug,
  getProjectPosition,
  getNextProject,
  getPreviousProject,
  pad2,
} from '@/lib/projects';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Not found' };

  const canonical = `/projects/${project.slug}`;
  return {
    title: `${project.title} — ${SITE_NAME}`,
    description: project.desc,
    alternates: { canonical },
    openGraph: {
      title: project.title,
      description: project.desc,
      type: 'article',
      url: `${SITE_URL}${canonical}`,
    },
    twitter: {
      card: 'summary',
      title: project.title,
      description: project.desc,
    },
  };
}

/** Case-study sections, numbered in the order the page presents them. */
const SECTIONS = [
  { id: 'context', label: 'Context' },
  { id: 'problem', label: 'Problem' },
  { id: 'objective', label: 'Objective' },
  { id: 'solution', label: 'Solution' },
  { id: 'process', label: 'Process' },
  { id: 'tools', label: 'Tools' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'info', label: 'Project info' },
] as const;

/** Split a block of copy into paragraphs on blank lines. */
function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split('\n\n').map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const total = projects.length;
  const position = getProjectPosition(slug);
  const prev = getPreviousProject(slug);
  const next = getNextProject(slug);
  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.desc,
    creator: { '@type': 'Person', name: SITE_NAME },
    dateCreated: project.year,
    genre: project.tags,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
  };

  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-neutral-900 selection:text-white">
      <SiteHeader />

      <main className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Back / close + case-study position */}
        <nav
          aria-label="Case study navigation"
          className="flex flex-wrap items-center justify-between gap-4 pt-12 md:pt-20 font-mono text-[10px] uppercase tracking-[0.2em]"
        >
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-neutral-600 transition-colors duration-200 hover:text-neutral-900"
          >
            <ArrowLeft
              aria-hidden="true"
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
            />
            All projects
          </Link>
          <span className="text-neutral-400">
            Case study {pad2(position)} / {pad2(total)}
          </span>
        </nav>

        {/* Header — title + short description */}
        <div className="@container min-w-0 mt-12 md:mt-16 max-w-4xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-6">
            Selected work — {project.year}
          </p>
          <Reveal line>
            <h1 className="display uppercase text-[clamp(2rem,7.5cqw,5.25rem)] text-neutral-900">
              {project.title}
            </h1>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <p className="text-neutral-600 text-lg md:text-xl leading-relaxed max-w-2xl mt-8 md:mt-10">
            {project.desc}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-10 border-t border-neutral-200/60 pt-6">
            {project.year}
            <span className="mx-3 text-neutral-300" aria-hidden="true">
              ·
            </span>
            {project.tags}
          </p>
        </Reveal>

        {/* Featured mockup */}
        <Reveal delay={120}>
          <figure className="mt-14 md:mt-16 border border-neutral-200">
            <ProjectMockup
              variant={project.variant}
              label={`Mockup of ${project.title}`}
              className="aspect-[4/3]"
            />
            <figcaption className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 px-4 py-3 border-t border-neutral-200">
              {project.title} — interface overview
            </figcaption>
          </figure>
        </Reveal>

        {/* Reading layout: sticky section index + narrow content column */}
        <div className="grid lg:grid-cols-12 gap-x-10 mt-16 md:mt-24">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <ArticleTOC
                items={SECTIONS.map((s) => ({
                  id: s.id,
                  label: s.label,
                }))}
              />
            </div>
          </aside>

          <div className="lg:col-span-9 min-w-0">
            <div className="max-w-[46rem]">
              {/* 01 / Context */}
              <Reveal>
                <section id="context" className="article-sec pt-12 first:pt-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                    01 / Context
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-8">
                    Context
                  </h2>
                  <div className="article-body">
                    <Paragraphs text={project.context} />
                  </div>
                </section>
              </Reveal>

              {/* 02 / Problem */}
              <Reveal delay={40}>
                <section id="problem" className="article-sec pt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                    02 / Problem
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-8">
                    Problem
                  </h2>
                  <div className="article-body">
                    <Paragraphs text={project.problem} />
                  </div>
                </section>
              </Reveal>

              {/* 03 / Objective */}
              <Reveal>
                <section id="objective" className="article-sec pt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                    03 / Objective
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-8">
                    Objective
                  </h2>
                  <ul className="mt-8">
                    {project.objective.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-6 py-4 border-t border-neutral-200/60 first:border-t-0"
                      >
                        <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-400 pt-1 shrink-0">
                          {pad2(i + 1)}
                        </span>
                        <span className="text-[15px] leading-relaxed text-neutral-700">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              {/* 04 / Solution */}
              <Reveal delay={40}>
                <section id="solution" className="article-sec pt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                    04 / Solution
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-8">
                    Solution
                  </h2>
                  <div className="article-body">
                    {project.solution.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 05 / Process — Research → Insight → Concept → Development → Testing → Final */}
              <Reveal>
                <section id="process" className="article-sec pt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                    05 / Process
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-8">
                    Process
                  </h2>
                  <ul className="mt-8">
                    {project.process.map((step, i) => (
                      <li
                        key={step.phase}
                        className="grid grid-cols-12 gap-x-4 py-6 border-t border-neutral-200/60 first:border-t-0"
                      >
                        <span className="col-span-1 font-mono text-[10px] tracking-[0.2em] text-neutral-400 pt-0.5">
                          {pad2(i + 1)}
                        </span>
                        <div className="col-span-11">
                          <h3 className="uppercase text-sm font-semibold tracking-tight text-neutral-900">
                            {step.phase}
                          </h3>
                          <p className="text-[15px] text-neutral-600 leading-relaxed mt-2">
                            {step.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              {/* 06 / Tools */}
              <Reveal delay={40}>
                <section id="tools" className="article-sec pt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                    06 / Tools
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-8">
                    Tools &amp; System
                  </h2>
                  <div className="mt-8 grid sm:grid-cols-2 gap-x-10">
                    {project.tools.map((tool) => (
                      <div key={tool.group} className="py-5 border-t border-neutral-200/60">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-2">
                          {tool.group}
                        </p>
                        <p className="text-[15px] font-medium text-neutral-900 leading-relaxed">
                          {tool.items}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 07 / Outcome */}
              <Reveal>
                <section id="outcome" className="article-sec pt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                    07 / Outcome
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-8">
                    Outcome
                  </h2>
                  <ul className="mt-8">
                    {project.outcome.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-5 py-4 border-t border-neutral-200/60 first:border-t-0"
                      >
                        <span className="text-emerald-600 mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span className="text-[15px] leading-relaxed text-neutral-700">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              {/* 08 / Project information */}
              <Reveal delay={40}>
                <section id="info" className="article-sec pt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                    08 / Project info
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-8">
                    Project Information
                  </h2>
                  <div className="mt-8 grid sm:grid-cols-2 gap-x-10">
                    {project.info.map((row) => (
                      <div key={row.label} className="py-5 border-t border-neutral-200/60">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-2">
                          {row.label}
                        </p>
                        <p className="text-[15px] font-medium text-neutral-900 leading-relaxed">
                          {row.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Previous / next — the series continues in both directions */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <Link
              href="/#work"
              className="group u-link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-900 pb-1"
            >
              <ArrowLeft
                aria-hidden="true"
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
              />
              Project index
            </Link>
          </Reveal>

          <div className="mt-14 md:mt-16 border-t border-neutral-200/60 pt-10 md:pt-12 grid md:grid-cols-2 gap-12 md:gap-10">
            {prev ? (
              <Reveal>
                <Link href={`/projects/${prev.slug}`} className="group block">
                  <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-6">
                    <ArrowLeft
                      aria-hidden="true"
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                    />
                    Previous project
                  </p>
                  <h2 className="display text-[clamp(1.5rem,3vw,2.25rem)] text-neutral-900 leading-tight transition-colors duration-300 group-hover:text-emerald-700">
                    {prev.title}
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-4">
                    {prev.year} · {prev.tags}
                  </p>
                </Link>
              </Reveal>
            ) : (
              <div />
            )}

            {next ? (
              <Reveal delay={60}>
                <Link
                  href={`/projects/${next.slug}`}
                  className="group block md:text-right md:justify-self-end"
                >
                  <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-6">
                    Next project
                    <ArrowRight
                      aria-hidden="true"
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </p>
                  <h2 className="display text-[clamp(1.5rem,3vw,2.25rem)] text-neutral-900 leading-tight transition-colors duration-300 group-hover:text-emerald-700">
                    {next.title}
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-4">
                    {next.year} · {next.tags}
                  </p>
                </Link>
              </Reveal>
            ) : (
              <div />
            )}
          </div>
        </div>
      </main>

      <SiteFooter />

      <CustomCursor />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
    </div>
  );
}
