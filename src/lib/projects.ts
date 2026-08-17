/**
 * Project helpers — lookup and editorial-sequence navigation for the
 * `/projects/[slug]` case-study pages. The homepage order IS the editorial
 * order (see `src/data/projects.ts`), so prev/next walk the same sequence,
 * wrapping at both ends like a continuous series.
 */

import { projects, type Project } from '@/data/projects';

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** 1-based position of a project in the editorial ordering (for "Case study 03/04"). */
export function getProjectPosition(slug: string): number {
  const idx = projects.findIndex((p) => p.slug === slug);
  return idx === -1 ? 1 : idx + 1;
}

/** The project that follows `slug` in the editorial ordering (wraps). */
export function getNextProject(slug: string): Project | undefined {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return undefined;
  return projects[(idx + 1) % projects.length];
}

/** The project that precedes `slug` in the editorial ordering (wraps). */
export function getPreviousProject(slug: string): Project | undefined {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return undefined;
  return projects[(idx - 1 + projects.length) % projects.length];
}

/** `8` → `08` — editorial numbering for sections and rows. */
export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}
