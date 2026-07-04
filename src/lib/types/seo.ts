export interface SeoMeta {
  metaTitle: string;
  metaDescription: string;
  slug: string;
  altText: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: string;
}

export interface SeoResult {
  id: string;
  articleId: string;
  articleTitle: string;
  score: number;
  meta: SeoMeta;
  suggestions: string[];
  serpPreview: { title: string; url: string; description: string };
  analyzedAt: string;
}
