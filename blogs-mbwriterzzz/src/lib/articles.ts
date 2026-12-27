import articlesIndexRaw from '../data/articles.index.json';
import siteMetaRaw from '../data/site-meta.generated.json';
import type { ArticleDetail, ArticleIndexItem, SiteMetaGenerated } from '../types/blog';

export const allArticles = articlesIndexRaw as ArticleIndexItem[];
export const siteMeta = siteMetaRaw as SiteMetaGenerated;

export function formatDisplayDate(iso: string | null): string {
  if (!iso) return 'Undated';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Undated';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export async function loadArticleDetail(slug: string): Promise<ArticleDetail | null> {
  try {
    const res = await fetch(`/content/${encodeURIComponent(slug)}.json`);
    if (!res.ok) return null;
    return (await res.json()) as ArticleDetail;
  } catch {
    return null;
  }
}

export function searchArticles(query: string): ArticleIndexItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return allArticles;
  const terms = q.split(/\s+/).filter(Boolean);

  return allArticles
    .map((article) => {
      const titleLower = article.title.toLowerCase();
      const excerptLower = article.excerpt.toLowerCase();
      const catLower = article.categories.map((c) => c.name.toLowerCase()).join(' ');
      const tagLower = article.tags.map((t) => t.name.toLowerCase()).join(' ');
      const bodyLower = article.searchText.toLowerCase();

      let score = 0;
      for (const term of terms) {
        if (titleLower.includes(term)) score += 6;
        else if (catLower.includes(term)) score += 4;
        else if (tagLower.includes(term)) score += 3;
        else if (excerptLower.includes(term)) score += 2;
        else if (bodyLower.includes(term)) score += 1;
        else return null;
      }
      return { article, score };
    })
    .filter((item): item is { article: ArticleIndexItem; score: number } => item !== null)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.article);
}

export function getRelatedArticles(target: ArticleIndexItem, limit = 3): ArticleIndexItem[] {
  const catSlugs = new Set(target.categories.map((c) => c.slug));
  const tagSlugs = new Set(target.tags.map((t) => t.slug));

  return allArticles
    .filter((a) => a.slug !== target.slug)
    .map((a) => {
      let score = 0;
      for (const c of a.categories) if (catSlugs.has(c.slug)) score += 3;
      for (const t of a.tags) if (tagSlugs.has(t.slug)) score += 1;
      return { a, score };
    })
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((x) => x.a);
}
