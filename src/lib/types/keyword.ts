export type KeywordIntent =
  | "informational"
  | "navigational"
  | "transactional"
  | "commercial";

export type KeywordSource =
  | "google_suggest"
  | "google_trends"
  | "people_also_ask"
  | "search_console"
  | "competitor"
  | "reddit"
  | "news";

export interface Keyword {
  id: string;
  keyword: string;
  cluster: string;
  volume: number;
  difficulty: number;
  intent: KeywordIntent;
  priority: "high" | "medium" | "low";
  trend: "up" | "stable" | "down";
  source: KeywordSource;
  createdAt: string;
}

export interface KeywordCluster {
  name: string;
  keywords: Keyword[];
  totalVolume: number;
  avgDifficulty: number;
}
