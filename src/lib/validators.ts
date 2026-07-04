import { z } from "zod";

export const knowledgeBaseSchema = z.object({
  type: z.string().min(1, "Type is required"),
  title: z.string().min(1, "Title is required").max(200),
  content: z.string().min(1, "Content is required"),
});

export const keywordSchema = z.object({
  keyword: z.string().min(1, "Keyword is required"),
  cluster: z.string().min(1, "Cluster is required"),
  volume: z.coerce.number().min(0),
  difficulty: z.coerce.number().min(0).max(100),
  intent: z.string().min(1),
  priority: z.string().min(1),
});

export const topicSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  primaryKeyword: z.string().min(1, "Primary keyword is required"),
  secondaryKeywords: z.string(),
  intent: z.string().min(1),
  targetAudience: z.string().min(1),
  cta: z.string(),
});

export const outlineSectionSchema = z.object({
  level: z.enum(["h2", "h3"]),
  title: z.string().min(1, "Section title is required"),
  keyPoints: z.string(),
});

export const articleGenerateSchema = z.object({
  topicId: z.string().min(1, "Topic is required"),
  outlineId: z.string().min(1, "Outline is required"),
  targetLength: z.coerce.number().min(500).default(1500),
  includeFaq: z.boolean().default(true),
  includeTables: z.boolean().default(true),
  tone: z.string().default("professional"),
});

export const seoMetaSchema = z.object({
  metaTitle: z.string().min(1).max(70),
  metaDescription: z.string().min(1).max(160),
  slug: z.string().min(1),
  canonical: z.string().url().optional().or(z.literal("")),
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
});

export const publishSchema = z.object({
  articleId: z.string().min(1),
  platform: z.string().min(1),
});

export type KnowledgeBaseFormData = z.infer<typeof knowledgeBaseSchema>;
export type KeywordFormData = z.infer<typeof keywordSchema>;
export type TopicFormData = z.infer<typeof topicSchema>;
export type ArticleGenerateFormData = z.infer<typeof articleGenerateSchema>;
export type SeoMetaFormData = z.infer<typeof seoMetaSchema>;
