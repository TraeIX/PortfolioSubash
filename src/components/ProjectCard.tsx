import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ProjectMockup from '@/components/ProjectMockup';
import type { Project } from '@/data/projects';

/**
 * ProjectCard — a "Selected Works" catalogue entry.
 *
 * The entire card (number, image, title, meta, description) and the arrow
 * button are both links to the SAME case-study page (`/projects/{slug}`) —
 * one destination, two affordances. Hovering anywhere on the card drives the
 * whole interaction: the mockup zooms, a dark veil + "View case study"
 * caption appear over the image, the title drifts, and the arrow button
 * fills. The `data-cursor` attribute tells the custom cursor to grow over
 * the card, signalling it is clickable.
 */
export default function ProjectCard({
  project,
  num,
  total,
}: {
  project: Project;
  /** Editorial number, e.g. `01`. */
  num: string;
  total: number;
}) {
  const href = `/projects/${project.slug}`;
  const label = `View ${project.title} case study`;

  return (
    <article data-cursor="project" className="group">
      <Link
        href={href}
        aria-label={label}
        className="block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-400">
          {num} / {String(total).padStart(2, '0')}
        </span>
        <span className="block h-px bg-neutral-200 mt-4" aria-hidden="true" />
        <span className="block font-mono text-4xl md:text-5xl tracking-tight text-neutral-300 mt-8 md:mt-10">
          {num}
        </span>
        <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-400 mt-3">
          Selected Work
        </span>

        {/* Image — the primary click target. Parallax wrapper is taller than
            the visible box so the drift never exposes an edge. */}
        <div className="relative overflow-hidden bg-neutral-100 aspect-[4/3] mt-8">
          <div data-parallax="0.06" className="absolute inset-x-0 -top-[6%] h-[112%]">
            <ProjectMockup
              variant={project.variant}
              label={`Mockup of ${project.title}`}
              className="transition-transform duration-[800ms] ease-[var(--ease-premium)] group-hover:scale-[1.03]"
            />
            <span
              className="absolute inset-0 bg-neutral-900 opacity-0 group-hover:opacity-15 transition-opacity duration-500"
              aria-hidden="true"
            />
          </div>
          {/* Hover caption — pinned to the visible container (the parallax
              wrapper overflows it), always pointing at the whole card. */}
          <span
            className="pointer-events-none absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.25em] text-white opacity-0 translate-y-2 transition-all duration-500 ease-[var(--ease-premium)] group-hover:opacity-100 group-hover:translate-y-0"
            aria-hidden="true"
          >
            View case study
          </span>
        </div>

        <div className="mt-6">
          <h3
            data-parallax-x="0.04"
            className="text-xl md:text-2xl font-bold tracking-tight text-neutral-900 transition-transform duration-[800ms] ease-[var(--ease-premium)] group-hover:translate-x-1"
          >
            {project.title}
            <span className="font-normal text-neutral-400"> — {num}</span>
          </h3>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-3">
            {project.tags}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 mt-1.5">
            {project.year}
          </p>
          <p className="text-sm text-neutral-500 leading-relaxed mt-4 max-w-sm">
            {project.desc}
          </p>
        </div>
      </Link>

      {/* Arrow / CTA — a second affordance for the same destination. It also
          reacts to group hover so image and arrow feel like one interaction. */}
      <Link
        href={href}
        aria-label={label}
        className="mt-6 w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 transition-all duration-[800ms] ease-[var(--ease-premium)] group-hover:scale-[1.06] group-hover:bg-foreground group-hover:text-background group-hover:border-neutral-900 hover:border-neutral-900 active:scale-95 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        <ArrowUpRight className="w-4 h-4 transition-transform duration-[800ms] ease-[var(--ease-premium)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </article>
  );
}
