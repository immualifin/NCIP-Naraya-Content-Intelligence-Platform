import type { TrafficDataPoint, ArticlePerformance, CitationDataPoint, AnalyticsOverview } from "@/lib/types";

export const mockAnalyticsOverview: AnalyticsOverview = {
  totalArticles: 127,
  totalTraffic: 45820,
  avgGeoScore: 88,
  totalCitations: 342,
  publishedThisMonth: 23,
  trafficTrend: 18.5,
  geoScoreTrend: 5.2,
  citationTrend: 12.8,
};

export const mockTrafficData: TrafficDataPoint[] = [
  { date: "2026-01", visitors: 28500, pageViews: 42000, avgTimeOnPage: 185 },
  { date: "2026-02", visitors: 31200, pageViews: 45500, avgTimeOnPage: 192 },
  { date: "2026-03", visitors: 33800, pageViews: 49800, avgTimeOnPage: 198 },
  { date: "2026-04", visitors: 36500, pageViews: 53200, avgTimeOnPage: 205 },
  { date: "2026-05", visitors: 39800, pageViews: 57500, avgTimeOnPage: 210 },
  { date: "2026-06", visitors: 42800, pageViews: 62000, avgTimeOnPage: 218 },
  { date: "2026-07", visitors: 45820, pageViews: 65800, avgTimeOnPage: 225 },
];

export const mockArticlePerformance: ArticlePerformance[] = [
  { articleId: "art-1", articleTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia", traffic: 8540, avgPosition: 3.2, ctr: 12.5, geoScore: 92, citations: 45 },
  { articleId: "art-7", articleTitle: "Managed IT Services: Solusi Hemat Biaya untuk Bisnis Jakarta", traffic: 7200, avgPosition: 4.1, ctr: 10.8, geoScore: 91, citations: 38 },
  { articleId: "art-2", articleTitle: "Strategi Migrasi Cloud untuk Enterprise: Panduan Step-by-Step", traffic: 6580, avgPosition: 5.3, ctr: 9.2, geoScore: 90, citations: 52 },
  { articleId: "art-3", articleTitle: "Transformasi Digital: Strategi dan Implementasi untuk Bisnis Indonesia", traffic: 4200, avgPosition: 8.5, ctr: 7.1, geoScore: 85, citations: 28 },
  { articleId: "art-8", articleTitle: "5G untuk Enterprise: Use Cases dan Peluang di Indonesia", traffic: 3800, avgPosition: 9.2, ctr: 6.5, geoScore: 82, citations: 22 },
  { articleId: "art-6", articleTitle: "Implementasi AI dan Machine Learning untuk Bisnis di Indonesia", traffic: 3100, avgPosition: 11.5, ctr: 5.2, geoScore: 78, citations: 18 },
  { articleId: "art-4", articleTitle: "SD-WAN: Solusi Jaringan Modern untuk Perusahaan Indonesia", traffic: 1800, avgPosition: 18.2, ctr: 3.1, geoScore: 72, citations: 8 },
  { articleId: "art-5", articleTitle: "Memahami Standar Data Center Tier 3 untuk Bisnis di Indonesia", traffic: 950, avgPosition: 22.8, ctr: 2.4, geoScore: 65, citations: 5 },
];

export const mockCitationData: CitationDataPoint[] = [
  { date: "2026-01", platform: "ChatGPT", count: 85 },
  { date: "2026-02", platform: "ChatGPT", count: 92 },
  { date: "2026-03", platform: "ChatGPT", count: 105 },
  { date: "2026-04", platform: "ChatGPT", count: 118 },
  { date: "2026-05", platform: "ChatGPT", count: 132 },
  { date: "2026-06", platform: "ChatGPT", count: 148 },
  { date: "2026-01", platform: "Google AI Overview", count: 45 },
  { date: "2026-02", platform: "Google AI Overview", count: 52 },
  { date: "2026-03", platform: "Google AI Overview", count: 58 },
  { date: "2026-04", platform: "Google AI Overview", count: 65 },
  { date: "2026-05", platform: "Google AI Overview", count: 78 },
  { date: "2026-06", platform: "Google AI Overview", count: 85 },
  { date: "2026-01", platform: "Perplexity", count: 28 },
  { date: "2026-02", platform: "Perplexity", count: 32 },
  { date: "2026-03", platform: "Perplexity", count: 38 },
  { date: "2026-04", platform: "Perplexity", count: 42 },
  { date: "2026-05", platform: "Perplexity", count: 48 },
  { date: "2026-06", platform: "Perplexity", count: 55 },
];
