export interface TrafficDataPoint {
  date: string;
  visitors: number;
  pageViews: number;
  avgTimeOnPage: number;
}

export interface ArticlePerformance {
  articleId: string;
  articleTitle: string;
  traffic: number;
  avgPosition: number;
  ctr: number;
  geoScore: number;
  citations: number;
}

export interface CitationDataPoint {
  date: string;
  platform: string;
  count: number;
}

export interface AnalyticsOverview {
  totalArticles: number;
  totalTraffic: number;
  avgGeoScore: number;
  totalCitations: number;
  publishedThisMonth: number;
  trafficTrend: number;
  geoScoreTrend: number;
  citationTrend: number;
}
