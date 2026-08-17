import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CustomCursor from '@/components/CustomCursor';
import Reveal from '@/components/Reveal';
import FeaturedPost from '@/components/FeaturedPost';
import BlogFilters from '@/components/BlogFilters';
import ArticleList from '@/components/ArticleList';
import Pagination from '@/components/Pagination';
import { getAllArticles, getFeaturedArticle } from '@/data/blog';
import { ARTICLES_PER_PAGE, clampPage, filterByCategory, paginate } from '@/lib/blog';
import { SITE_NAME } from '@/lib/site';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}): Promise<Metadata> {
  const { page: pageParam, category } = await searchParams;
  const categoryKey = category && category.toLowerCase() !== 'all' ? category.toLowerCase() : undefined;
  const filtered = filterByCategory(getAllArticles(), categoryKey);
  const totalPages = Math.max(1, Math.ceil(filtered.length / ARTICLES_PER_PAGE));
  const page = clampPage(pageParam, totalPages);

  // Canonicalize the current view (page + category) so every filter/pagination
  // combination resolves to itself rather than collapsing to a single URL.
  const qs: string[] = [];
  if (categoryKey) qs.push(`category=${categoryKey}`);
  if (page > 1) qs.push(`page=${page}`);
  const canonical = qs.length > 0 ? `/blog?${qs.join('&')}` : '/blog';

  const intro =
    'Insights, tutorials, notes, and things I\u2019m learning about design, development, technology and digital systems.';
  const title = categoryKey
    ? `${categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1)} articles — ${SITE_NAME}`
    : `Blog — ${SITE_NAME}`;
  return {
    title,
    description: intro,
    alternates: { canonical },
  };
}

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}) {
  const { page: pageParam, category } = await searchParams;
  const categoryKey = category && category.toLowerCase() !== 'all' ? category.toLowerCase() : undefined;

  const filtered = filterByCategory(getAllArticles(), categoryKey);
  const totalPages = Math.max(1, Math.ceil(filtered.length / ARTICLES_PER_PAGE));
  const page = clampPage(pageParam, totalPages);
  const { items, total } = paginate(filtered, page);

  // The featured article is editorial article #1. On the unfiltered first page
  // it renders as the large featured block instead of a row (still counted
  // toward the 10 per page, so pagination stays exact).
  const featured = getFeaturedArticle();
  const showFeatured = !categoryKey && page === 1;
  let rows = items;
  if (showFeatured && featured && rows[0]?.slug === featured.slug) {
    rows = rows.slice(1);
  }

  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-neutral-900 selection:text-white">
      <SiteHeader />

      <main className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Intro */}
        <div className="@container min-w-0 pt-12 md:pt-20">
          <Reveal line>
            <h1 className="display uppercase text-[clamp(2.75rem,12cqw,8.5rem)] text-neutral-900">
              Blog
            </h1>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <p className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-lg mt-10 md:mt-12">
            Insights, tutorials, notes, and things I&rsquo;m learning about
            design, development, technology and digital systems.
          </p>
        </Reveal>

        {/* Metadata line */}
        <div className="flex items-baseline justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-12 md:mt-14">
          <span>Writing / 2026</span>
          <span className="text-right">
            {String(total).padStart(2, '0')} Articles / {ARTICLES_PER_PAGE} Per Page
          </span>
        </div>

        {/* Category navigation */}
        <div className="mt-8 md:mt-10">
          <BlogFilters active={categoryKey ?? 'all'} />
        </div>

        {/* Featured article */}
        {showFeatured && featured ? (
          <div className="mt-20 md:mt-24">
            <FeaturedPost article={featured} />
          </div>
        ) : null}

        {/* Latest articles */}
        <div className="mt-20 md:mt-24 flex items-baseline justify-between gap-4">
          <Reveal>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-900">
              Latest articles
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
              {String(total).padStart(2, '0')} articles
            </span>
          </Reveal>
        </div>

        {/* Article list */}
        <div className="mt-2">
          <ArticleList articles={rows} />
        </div>

        {/* Pagination */}
        <Pagination page={page} totalPages={totalPages} category={categoryKey} />
      </main>

      <SiteFooter />

      <CustomCursor />
    </div>
  );
}
