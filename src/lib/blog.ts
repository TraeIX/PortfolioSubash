import {
  articles,
  getAllArticles,
  type Article,
  type Category,
} from '@/data/blog';

export const ARTICLES_PER_PAGE = 5;

export const CATEGORY_PARAM: Record<string, Category> = {
  design: 'DESIGN',
  development: 'DEVELOPMENT',
  systems: 'SYSTEMS',
  notes: 'NOTES',
};

export interface Paginated<T> {
  items: T[];
  page: number;
  totalPages: number;
  total: number;
}

/**
 * Filter an article list by a category key (`undefined`/`'all'` = no filter).
 * Accepts either a lowercase URL param or an uppercase Category label.
 */
export function filterByCategory(
  list: Article[],
  category?: string,
): Article[] {
  if (!category || category.toLowerCase() === 'all') return list;
  const label = CATEGORY_PARAM[category.toLowerCase()] ?? category.toUpperCase();
  return list.filter((a) => a.category === label);
}

/**
 * Clamp an arbitrary page number into [1, totalPages].
 */
export function clampPage(raw: string | undefined, totalPages: number): number {
  const n = Number.parseInt(raw ?? '', 10);
  if (Number.isNaN(n) || n < 1) return 1;
  return Math.min(n, Math.max(1, totalPages));
}

/**
 * Paginate a list — returns the slice for `page` plus pagination metadata.
 * Safe against impossible pages (out-of-range pages are clamped by the caller).
 */
export function paginate<T>(list: T[], page: number, perPage = ARTICLES_PER_PAGE): Paginated<T> {
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage;
  return {
    items: list.slice(start, start + perPage),
    page,
    totalPages,
    total,
  };
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/**
 * The article that follows `slug` in the editorial ordering (newest first).
 * Used for the "NEXT / …" block at the end of an article.
 */
export function getNextArticle(slug: string): Article | undefined {
  const list = getAllArticles();
  const idx = list.findIndex((a) => a.slug === slug);
  if (idx === -1) return undefined;
  return list[idx + 1];
}

/** 1-based position of an article in the editorial ordering (for "NEXT / 02"). */
export function getArticlePosition(slug: string): number {
  const list = getAllArticles();
  const idx = list.findIndex((a) => a.slug === slug);
  return idx === -1 ? 1 : idx + 1;
}

const MONTHS = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER',
];

/** `2026-08-12` → `12 AUGUST 2026` */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`;
}

/** `2026-08-12` → `AUG 12, 2026` — compact date for article meta lines. */
export function formatDateShort(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const month = MONTHS[m - 1] ? MONTHS[m - 1].slice(0, 3) : '???';
  return `${month} ${String(d).padStart(2, '0')}, ${y}`;
}

/** `8` → `08 MIN` */
export function formatMinutes(minutes: number): string {
  return `${String(minutes).padStart(2, '0')} MIN`;
}

/** `7` → `07` — editorial numbering for rows, pages and sections. */
export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Build the index URL for a category + page combination.
 * Page 1 and ALL omit their parameters so URLs stay clean.
 */
export function indexUrl(category?: string, page?: number): string {
  const cat = category && category.toLowerCase() !== 'all' ? category.toLowerCase() : undefined;
  const p = page && page > 1 ? page : undefined;
  const parts: string[] = [];
  if (cat) parts.push(`category=${encodeURIComponent(cat)}`);
  if (p) parts.push(`page=${p}`);
  return parts.length ? `/blog?${parts.join('&')}` : '/blog';
}
