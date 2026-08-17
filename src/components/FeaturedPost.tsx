import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { formatDateShort, formatMinutes } from '@/lib/blog';
import type { Article } from '@/data/blog';

/**
 * The featured article — a traditional two-column layout: large image on the
 * left, FEATURED label + title + excerpt + meta + "Read article →" on the
 * right. On mobile the image comes first, then the label and text. The whole
 * block is one link; image scales subtly on hover.
 */
export default function FeaturedPost({ article }: { article: Article }) {
  return (
    <Reveal>
      <section className="border-t border-neutral-200/60 pt-10 md:pt-12">
        <Link
          href={`/blog/${article.slug}`}
          className="group grid md:grid-cols-12 gap-8 md:gap-12 items-start"
        >
          {/* Image */}
          <div className="md:col-span-7">
            <div className="relative overflow-hidden border border-neutral-200 bg-neutral-100 aspect-[3/2]">
              {article.image ? (
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] group-focus-visible:scale-[1.02]"
                />
              ) : null}
            </div>
          </div>

          {/* Text */}
          <div className="md:col-span-5 flex flex-col items-start">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-6">
              Featured
            </span>

            <h2 className="display text-[clamp(1.75rem,3.2vw,2.75rem)] text-neutral-900 leading-tight transition-colors duration-300 group-hover:text-emerald-700">
              {article.title}
            </h2>
            <p className="text-neutral-600 text-base md:text-lg leading-relaxed mt-5">
              {article.excerpt}
            </p>

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-8">
              {article.category} · {formatMinutes(article.minutes)} ·{' '}
              {formatDateShort(article.date)}
            </p>

            <span className="u-link inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 mt-8 pb-1">
              Read article
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </span>
          </div>
        </Link>
      </section>
    </Reveal>
  );
}
