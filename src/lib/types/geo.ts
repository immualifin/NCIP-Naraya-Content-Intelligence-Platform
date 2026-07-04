export interface GeoChecklistItem {
  id: string;
  label: string;
  description: string;
  passed: boolean;
  category: "definition" | "structure" | "entities" | "readability" | "links" | "schema";
}

export interface GeoSuggestion {
  id: string;
  category: string;
  title: string;
  description: string;
  originalText?: string;
  suggestedText?: string;
  applied: boolean;
}

export interface GeoResult {
  id: string;
  articleId: string;
  articleTitle: string;
  score: number;
  checklist: GeoChecklistItem[];
  suggestions: GeoSuggestion[];
  fixedContent?: string;
  analyzedAt: string;
}
