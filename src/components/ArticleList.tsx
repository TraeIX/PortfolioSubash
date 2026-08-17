import ArticleRow from '@/components/ArticleRow';
import type { Article } from '@/data/blog';

/**
 * Renders the article rows for the current page with a staggered reveal.
 */
export default function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <div>
      {articles.map((article, i) => (
        <ArticleRow key={article.slug} article={article} delay={i * 40} />
      ))}
    </div>
  );
}
