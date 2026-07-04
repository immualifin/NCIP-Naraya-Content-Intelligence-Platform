import type { DashboardStats, ActivityItem, PipelineStage } from "@/lib/types";

export const mockDashboardStats: DashboardStats = {
  totalArticles: 127,
  articlesThisMonth: 23,
  avgGeoScore: 88,
  totalKeywords: 456,
  publishedArticles: 98,
  draftArticles: 15,
  reviewArticles: 14,
  totalTraffic: 45820,
};

export const mockActivityFeed: ActivityItem[] = [
  {
    id: "1",
    type: "article_published",
    title: "Article Published",
    description: '"Keamanan Jaringan 5G untuk Enterprise" published to WordPress',
    timestamp: new Date(Date.now() - 10 * 60000).toISOString(),
  },
  {
    id: "2",
    type: "geo_optimized",
    title: "GEO Optimization Complete",
    description: '"Cloud Migration Strategy" reached GEO Score 94',
    timestamp: new Date(Date.now() - 25 * 60000).toISOString(),
  },
  {
    id: "3",
    type: "fact_check",
    title: "Fact Check Passed",
    description: '"Managed Security Services" passed all fact checks',
    timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
  },
  {
    id: "4",
    type: "article_created",
    title: "New Article Generated",
    description: '"IoT Solutions untuk Smart City" draft created',
    timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
  },
  {
    id: "5",
    type: "keyword_discovered",
    title: "Keywords Discovered",
    description: '12 new keywords found in cluster "edge computing"',
    timestamp: new Date(Date.now() - 3 * 3600000).toISOString(),
  },
  {
    id: "6",
    type: "schema_generated",
    title: "Schema Generated",
    description: 'FAQ and Article schema added to "Network Infrastructure"',
    timestamp: new Date(Date.now() - 4 * 3600000).toISOString(),
  },
  {
    id: "7",
    type: "article_published",
    title: "Article Published",
    description: '"Digital Transformation Framework" published to Laravel CMS',
    timestamp: new Date(Date.now() - 5 * 3600000).toISOString(),
  },
  {
    id: "8",
    type: "geo_optimized",
    title: "GEO Optimization Complete",
    description: '"Data Center Solutions" improved from GEO 72 to GEO 91',
    timestamp: new Date(Date.now() - 6 * 3600000).toISOString(),
  },
];

export const mockPipeline: PipelineStage[] = [
  { id: "kb", name: "Knowledge Base", count: 18, status: "completed" },
  { id: "keywords", name: "Keywords", count: 456, status: "completed" },
  { id: "topics", name: "Topics", count: 45, status: "completed" },
  { id: "outlines", name: "Outlines", count: 12, status: "active" },
  { id: "articles", name: "Articles", count: 127, status: "active" },
  { id: "geo", name: "GEO", count: 85, status: "active" },
  { id: "factcheck", name: "Fact Check", count: 72, status: "pending" },
  { id: "seo", name: "SEO", count: 65, status: "pending" },
  { id: "links", name: "Links", count: 58, status: "pending" },
  { id: "schema", name: "Schema", count: 90, status: "completed" },
  { id: "images", name: "Images", count: 40, status: "pending" },
  { id: "publish", name: "Publish", count: 98, status: "completed" },
];
