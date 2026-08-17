import Link from 'next/link';
import { BLOG_CATEGORIES } from '@/data/blog';

/**
 * Category navigation — editorial mono links with a growing underline,
 * active category in emerald. URL-driven: changing category resets the page
 * because the links carry no page param. On mobile the row scrolls
 * horizontally instead of wrapping.
 */
export default function BlogFilters({ active }: { active: string }) {
  return (
    <nav
      aria-label="Article categories"
      className="flex items-center gap-8 overflow-x-auto whitespace-nowrap pb-3 -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap md:gap-x-9 md:gap-y-3 md:overflow-visible md:pb-0 border-t border-neutral-200/60 pt-8 md:pt-10"
    >
      {BLOG_CATEGORIES.map((cat) => {
        const key = cat === 'ALL' ? 'all' : cat.toLowerCase();
        const isActive = active === key;
        return (
          <Link
            key={cat}
            href={key === 'all' ? '/blog' : `/blog?category=${key}`}
            aria-current={isActive ? 'true' : undefined}
            className={`blog-filter font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-200 ${
              isActive ? 'is-active' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            {cat}
          </Link>
        );
      })}
    </nav>
  );
}
