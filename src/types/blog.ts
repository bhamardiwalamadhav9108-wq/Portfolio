export interface TermRef {
  name: string;
  slug: string;
}

export interface TermSummary extends TermRef {
  description: string;
  count: number;
}

export interface MediaAsset {
  src: string;
  alt: string;
  caption?: string;
}

export interface ArticleSeo {
  title: string;
  description: string;
  canonicalUrl: string;
}

export interface ArticleIndexItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string | null;
  updatedAt: string | null;
  authorName: string;
  authorSlug: string;
  categories: TermRef[];
  tags: TermRef[];
  featuredImage: MediaAsset | null;
  readingTimeMinutes: number;
  wordCount: number;
  seo: ArticleSeo;
  source: string;
  originalStatus: string;
  searchText: string;
}

export interface ArticleHeading {
  id: string;
  text: string;
  level: number;
}

export interface ArticleDetail {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string | null;
  updatedAt: string | null;
  authorName: string;
  categories: TermRef[];
  tags: TermRef[];
  featuredImage: MediaAsset | null;
  readingTimeMinutes: number;
  wordCount: number;
  seo: ArticleSeo;
  headings: ArticleHeading[];
  contentHtml: string;
}

export interface GeneratedAuthor {
  id: string;
  name: string;
  slug: string;
  bio: string;
}

export interface SiteMetaGenerated {
  generatedAt: string;
  sourceSql: string;
  categories: TermSummary[];
  tags: TermSummary[];
  authors: GeneratedAuthor[];
}
