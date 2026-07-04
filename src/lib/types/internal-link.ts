export interface LinkSuggestion {
  id: string;
  targetArticleId: string;
  targetTitle: string;
  anchorText: string;
  position: "intro" | "body" | "conclusion";
  relevance: number;
  type: "article" | "service" | "faq" | "category";
}

export interface InternalLinkResult {
  id: string;
  articleId: string;
  articleTitle: string;
  suggestions: LinkSuggestion[];
  totalLinks: number;
  coveragePercent: number;
  analyzedAt: string;
}
