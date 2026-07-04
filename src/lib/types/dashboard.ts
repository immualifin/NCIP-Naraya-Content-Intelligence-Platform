import type { ArticleStatus } from "./article";

export interface DashboardStats {
  totalArticles: number;
  articlesThisMonth: number;
  avgGeoScore: number;
  totalKeywords: number;
  publishedArticles: number;
  draftArticles: number;
  reviewArticles: number;
  totalTraffic: number;
}

export interface ActivityItem {
  id: string;
  type:
    | "article_created"
    | "article_published"
    | "geo_optimized"
    | "fact_check"
    | "keyword_discovered"
    | "schema_generated";
  title: string;
  description: string;
  timestamp: string;
}

export interface PipelineStage {
  id: string;
  name: string;
  count: number;
  status: "completed" | "active" | "pending" | "error";
}
