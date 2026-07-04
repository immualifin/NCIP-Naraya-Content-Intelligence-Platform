export type ArticleStatus = "draft" | "review" | "optimized" | "published" | "archived";

export interface ArticleMeta {
  title: string;
  description: string;
  slug: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterCard?: string;
  canonicalUrl?: string;
  altText?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  htmlContent?: string;
  meta: ArticleMeta;
  faq: { question: string; answer: string }[];
  schema: Record<string, unknown> | null;
  status: ArticleStatus;
  geoScore: number;
  seoScore: number;
  wordCount: number;
  readingTime: number;
  topicId: string;
  outlineId: string;
  keywords: string[];
  internalLinks: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ArticleVersion {
  id: string;
  articleId: string;
  content: string;
  version: number;
  createdAt: string;
}
