export type TopicStatus = "planned" | "in_progress" | "outlined" | "drafted" | "published";

export interface Topic {
  id: string;
  keywordId: string;
  keywordName: string;
  title: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: string;
  targetAudience: string;
  readingTime: number;
  cta: string;
  status: TopicStatus;
  createdAt: string;
  updatedAt: string;
}
