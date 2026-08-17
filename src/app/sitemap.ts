import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllArticles } from "@/data/blog";
import { ARTICLES_PER_PAGE } from "@/lib/blog";
import { getAllProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const totalPages = Math.max(1, Math.ceil(articles.length / ARTICLES_PER_PAGE));
  const projectEntries: MetadataRoute.Sitemap = getAllProjects().map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.6 },
    ...projectEntries,
  ];

  // Paginated blog views are indexable and self-canonicalizing.
  for (let page = 2; page <= totalPages; page++) {
    entries.push({
      url: `${SITE_URL}/blog?page=${page}`,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  for (const article of articles) {
    entries.push({
      url: `${SITE_URL}/blog/${article.slug}`,
      lastModified: article.date,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
