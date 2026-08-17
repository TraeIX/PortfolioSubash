import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CustomCursor from '@/components/CustomCursor';
import Reveal from '@/components/Reveal';
import ArticleTOC from '@/components/ArticleTOC';
import ArticleNavigation from '@/components/ArticleNavigation';
import { articles, type Block } from '@/data/blog';
import { SITE_URL, SITE_NAME, SITE_OG_IMAGE } from '@/lib/site';
import {
  formatDate,
  formatMinutes,
  getArticleBySlug,
  getNextArticle,
  pad2,
} from '@/lib/blog';

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Not found' };
  const description = article.excerpt;
  const canonical = `/blog/${article.slug}`;
  const image = article.image ? { url: article.image.src } : { url: SITE_OG_IMAGE };
  return {
    title: `${article.title} — ${SITE_NAME}`,
    description,
    alternates: { canonical },
    openGraph: {
      title: article.title,
      description,
      type: 'article',
      url: `${SITE_URL}${canonical}`,
      publishedTime: article.date,
      authors: [article.author],
      tags: article.tags,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description,
      images: [image.url],
    },
  };
}

function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>;
    case 'quote':
      return (
        <blockquote className="article-quote">
          <p>
            <span className="q-mark" aria-hidden="true">
              &ldquo;
            </span>
            {block.text}
          </p>
          {block.source ? <footer>{block.source}</footer> : null}
        </blockquote>
      );
    case 'code':
      return (
        <pre className="article-code">
          <code>{block.code}</code>
        </pre>
      );
    case 'image':
      return (
        <figure className="article-figure">
          <img src={block.src} alt={block.alt} loading="lazy" />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const next = getNextArticle(slug);
  const tocItems = article.sections.map((section, i) => ({
    id: `sec-${i + 1}`,
    label: section.heading,
  }));
  const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    author: { '@type': 'Person', name: article.author },
    publisher: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
    image: article.image?.src ?? SITE_OG_IMAGE,
    keywords: article.tags.join(', '),
    articleSection: article.category,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Blog', item: `${SITE_URL}/blog` },
      {
        '@type': 'ListItem',
        position: 2,
        name: article.category,
        item: `${SITE_URL}/blog?category=${article.category.toLowerCase()}`,
      },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-neutral-900 selection:text-white">
      <SiteHeader />

      <main className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 pt-12 md:pt-20"
        >
          <Link href="/blog" className="transition-colors duration-200 hover:text-neutral-900">
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/blog?category=${article.category.toLowerCase()}`}
            className="transition-colors duration-200 hover:text-neutral-900"
          >
            {article.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-neutral-600">{article.title}</span>
        </nav>

        {/* Article header */}
        <div className="@container min-w-0 mt-12 md:mt-16 max-w-4xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-6">
            {article.category}
          </p>
          <Reveal line>
            <h1 className="display uppercase text-[clamp(2rem,7.5cqw,5.25rem)] text-neutral-900">
              {article.title}
            </h1>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <p className="text-neutral-600 text-lg md:text-xl leading-relaxed max-w-2xl mt-8 md:mt-10">
            {article.excerpt}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-10 border-t border-neutral-200/60 pt-6">
            {formatDate(article.date)}
            <span className="mx-3 text-neutral-300" aria-hidden="true">
              ·
            </span>
            {formatMinutes(article.minutes)} read
            <span className="mx-3 text-neutral-300" aria-hidden="true">
              ·
            </span>
            Written by {article.author}
          </p>
        </Reveal>

        {/* Featured image */}
        {article.image ? (
          <Reveal delay={120}>
            <figure className="mt-14 md:mt-16 border border-neutral-200">
              <Image
                src={article.image.src}
                alt={article.image.alt}
                width={1200}
                height={750}
                sizes="(max-width: 768px) 100vw, 900px"
                className="w-full aspect-[16/10] object-cover"
              />
              {article.image.caption ? (
                <figcaption className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 px-4 py-3">
                  {article.image.caption}
                </figcaption>
              ) : null}
            </figure>
          </Reveal>
        ) : null}

        {/* Reading layout: sticky sidebar (TOC + info) + narrow column */}
        <div className="grid lg:grid-cols-12 gap-x-10 mt-16 md:mt-24">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <ArticleTOC items={tocItems} />

              <div className="mt-12 border-t border-neutral-200/60 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-5">
                  Article info
                </p>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 space-y-2.5">
                  <p>{article.category}</p>
                  <p>{formatMinutes(article.minutes)} read</p>
                  <p>{formatDate(article.date)}</p>
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-9 min-w-0">
            <div className="max-w-[46rem]">
              {article.sections.map((section, i) => (
                <Reveal key={section.heading} delay={i % 2 === 0 ? 0 : 40}>
                  <section
                    id={`sec-${i + 1}`}
                    className="article-sec pt-12 first:pt-0"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                      {pad2(i + 1)} / {section.heading}
                    </p>
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-8">
                      {section.heading}
                    </h2>
                    <div className="article-body">
                      {section.blocks.map((block, bi) => (
                        <BlockRenderer key={bi} block={block} />
                      ))}
                    </div>
                  </section>
                </Reveal>
              ))}

              {/* Tags */}
              <Reveal>
                <div className="border-t border-neutral-200/60 mt-16 pt-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-5">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-x-7 gap-y-3">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Back to blog + next article */}
        <ArticleNavigation next={next} />
      </main>

      <SiteFooter />

      <CustomCursor />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}
