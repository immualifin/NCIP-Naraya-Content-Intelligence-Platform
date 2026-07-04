import {
  pgTable,
  uuid,
  text,
  integer,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";
import { topic } from "./topics";
import { outline } from "./outlines";
import { user } from "./auth";

export const article = pgTable("article", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  content: text("content").notNull().default(""),
  htmlContent: text("html_content"),
  meta: jsonb("meta")
    .$type<{
      title: string;
      description: string;
      slug: string;
      ogTitle?: string;
      ogDescription?: string;
      ogImage?: string;
      twitterCard?: string;
      canonicalUrl?: string;
      altText?: string;
    }>()
    .notNull()
    .default({ title: "", description: "", slug: "" }),
  faq: jsonb("faq")
    .$type<{ question: string; answer: string }[]>()
    .notNull()
    .default([]),
  schema: jsonb("schema").$type<Record<string, unknown> | null>().default(null),
  status: text("status", {
    enum: ["draft", "review", "optimized", "published", "archived"],
  })
    .notNull()
    .default("draft"),
  geoScore: integer("geo_score").notNull().default(0),
  seoScore: integer("seo_score").notNull().default(0),
  wordCount: integer("word_count").notNull().default(0),
  readingTime: integer("reading_time").notNull().default(0),
  topicId: uuid("topic_id").references(() => topic.id, {
    onDelete: "set null",
  }),
  outlineId: uuid("outline_id").references(() => outline.id, {
    onDelete: "set null",
  }),
  keywords: jsonb("keywords").$type<string[]>().notNull().default([]),
  internalLinks: integer("internal_links").notNull().default(0),
  publishedAt: timestamp("published_at"),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const articleVersion = pgTable("article_version", {
  id: uuid("id").primaryKey().defaultRandom(),
  articleId: uuid("article_id")
    .notNull()
    .references(() => article.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  version: integer("version").notNull(),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
