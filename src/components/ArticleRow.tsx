import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { formatDateShort, formatMinutes } from '@/lib/blog';
import type { Article } from '@/data/blog';

/**
 * One traditional article row: thumbnail on the left, content on the right —
 * meta line (category · reading time · date), title, excerpt, then an obvious
 * "Read article →" link. The whole row is the link; thin rule separates rows.
 */
export default function ArticleRow({
  article,
  delay = 0,
}: {
  article: Article;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <Link
        href={`/blog/${article.slug}`}
        className="group grid md:grid-cols-12 gap-6 md:gap-10 py-10 md:py-12 border-t border-neutral-200/60 items-start"
      >
        {/* Thumbnail */}
        <div className="md:col-span-4">
          <div className="relative overflow-hidden border border-neutral-200 bg-neutral-100 aspect-[3/2]">
            {article.image ? (
              <Image
                src={article.image.src}
                alt={article.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] group-focus-visible:scale-[1.02]"
              />
            ) : null}
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            {article.category} · {formatMinutes(article.minutes)} ·{' '}
            {formatDateShort(article.date)}
          </p>

          <h3 className="text-xl md:text-2xl font-bold tracking-tight text-neutral-900 mt-3 transition-colors duration-300 group-hover:text-emerald-700">
            {article.title}
          </h3>

          <p className="text-neutral-600 text-sm md:text-base leading-relaxed mt-3 max-w-2xl">
            {article.excerpt}
          </p>

          <span className="u-link inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 mt-6 pb-1">
            Read article
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
