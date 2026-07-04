export interface OutlineSection {
  id: string;
  level: "h2" | "h3";
  title: string;
  keyPoints: string[];
}

export interface Outline {
  id: string;
  topicId: string;
  topicTitle: string;
  title: string;
  introduction: string;
  sections: OutlineSection[];
  faq: string[];
  summary: string;
  status: "draft" | "approved" | "in_use";
  createdAt: string;
}
