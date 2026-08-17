import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { formatDateShort, formatMinutes } from '@/lib/blog';
import type { Article } from '@/data/blog';

/**
 * End-of-article navigation: a clear "← Back to Blog" link, then a prominent
 * NEXT ARTICLE block (dynamically computed) with title, excerpt and a
 * "Read next →" call to action.
 */
export default function ArticleNavigation({
  next,
}: {
  next?: Article;
}) {
  return (
    <div className="mt-20 md:mt-28">
      <Reveal>
        <Link
          href="/blog"
          className="group u-link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-900 pb-1"
        >
          <ArrowLeft
            aria-hidden="true"
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
          />
          Back to blog
        </Link>
      </Reveal>

      {next ? (
        <Reveal delay={60}>
          <div className="mt-14 md:mt-16 border-t border-neutral-200/60 pt-10 md:pt-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-6">
              Next article
            </p>
            <Link href={`/blog/${next.slug}`} className="group block">
              <h2 className="display text-[clamp(1.75rem,3.6vw,2.75rem)] text-neutral-900 leading-tight transition-colors duration-300 group-hover:text-emerald-700">
                {next.title}
              </h2>
              <p className="text-neutral-600 mt-4 max-w-xl leading-relaxed">
                {next.excerpt}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-6">
                {next.category} · {formatMinutes(next.minutes)} ·{' '}
                {formatDateShort(next.date)}
              </p>
              <span className="u-link inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 mt-6 pb-1">
                Read next
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </span>
            </Link>
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}
