import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { indexUrl } from '@/lib/blog';

/**
 * Pagination — ← Previous / 1 2 3 4 5 / Next → with comfortable touch targets
 * (48px tall, 44px+ wide on desktop). The active page is boxed in emerald;
 * inactive pages get a growing underline on hover/focus. Previous/Next keep
 * their height when disabled so the layout never shifts. Labels shorten to
 * Prev/Next on small screens.
 */
export default function Pagination({
  page,
  totalPages,
  category,
}: {
  page: number;
  totalPages: number;
  category?: string;
}) {
  const numbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const numClass = (n: number) =>
    `pagination-num pag-link inline-flex items-center justify-center min-w-0 sm:min-w-[44px] px-2 sm:px-0 h-12 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-200 ${
      n === page ? 'is-active' : 'text-neutral-500 hover:text-emerald-700'
    }`;

  const navClass = (disabled: boolean) =>
    `pag-link inline-flex items-center justify-center gap-2 min-w-[44px] h-12 px-2 sm:px-4 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-200 ${
      disabled ? 'text-neutral-300' : 'text-neutral-500 hover:text-emerald-700'
    }`;

  const prevLabel = (
    <>
      <span className="hidden sm:inline">Previous</span>
      <span className="sm:hidden">Prev</span>
    </>
  );
  const nextLabel = (
    <>
      <span className="hidden sm:inline">Next</span>
      <span className="sm:hidden">Next</span>
    </>
  );

  return (
    <nav
      aria-label="Blog pagination"
      className="flex items-center justify-between gap-2 sm:gap-6 whitespace-nowrap pt-8 mt-10 border-t border-neutral-200/60"
    >
      {page > 1 ? (
        <Link href={indexUrl(category, page - 1)} className={navClass(false)}>
          <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
          {prevLabel}
        </Link>
      ) : (
        <span aria-hidden="true" className={navClass(true)}>
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          {prevLabel}
        </span>
      )}

      <div className="flex items-center gap-1 sm:gap-2">
        {numbers.map((n) => (
          <Link
            key={n}
            href={indexUrl(category, n)}
            aria-current={n === page ? 'page' : undefined}
            className={numClass(n)}
          >
            {n}
          </Link>
        ))}
      </div>

      {page < totalPages ? (
        <Link href={indexUrl(category, page + 1)} className={navClass(false)}>
          {nextLabel}
          <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
        </Link>
      ) : (
        <span aria-hidden="true" className={navClass(true)}>
          {nextLabel}
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </span>
      )}
    </nav>
  );
}
