import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";
import { article } from "./articles";
import { user } from "./auth";

export const geoResult = pgTable("geo_result", {
  id: uuid("id").primaryKey().defaultRandom(),
  articleId: uuid("article_id")
    .notNull()
    .references(() => article.id, { onDelete: "cascade" }),
  articleTitle: text("article_title").notNull().default(""),
  score: integer("score").notNull().default(0),
  checklist: jsonb("checklist")
    .$type<
      {
        id: string;
        label: string;
        description: string;
        passed: boolean;
        category: string;
      }[]
    >()
    .notNull()
    .default([]),
  suggestions: jsonb("suggestions")
    .$type<
      {
        id: string;
        category: string;
        title: string;
        description: string;
        originalText?: string;
        suggestedText?: string;
        applied: boolean;
      }[]
    >()
    .notNull()
    .default([]),
  fixedContent: text("fixed_content"),
  analyzedAt: timestamp("analyzed_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const factCheckResult = pgTable("fact_check_result", {
  id: uuid("id").primaryKey().defaultRandom(),
  articleId: uuid("article_id")
    .notNull()
    .references(() => article.id, { onDelete: "cascade" }),
  articleTitle: text("article_title").notNull().default(""),
  claims: jsonb("claims")
    .$type<
      {
        id: string;
        claim: string;
        source: string;
        status: string;
        explanation: string;
        correction?: string;
        location: string;
      }[]
    >()
    .notNull()
    .default([]),
  passedCount: integer("passed_count").notNull().default(0),
  needReviewCount: integer("need_review_count").notNull().default(0),
  warningCount: integer("warning_count").notNull().default(0),
  overallStatus: text("overall_status", {
    enum: ["passed", "need_review", "warning"],
  })
    .notNull()
    .default("need_review"),
  checkedAt: timestamp("checked_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const seoResult = pgTable("seo_result", {
  id: uuid("id").primaryKey().defaultRandom(),
  articleId: uuid("article_id")
    .notNull()
    .references(() => article.id, { onDelete: "cascade" }),
  articleTitle: text("article_title").notNull().default(""),
  score: integer("score").notNull().default(0),
  meta: jsonb("meta")
    .$type<{
      metaTitle: string;
      metaDescription: string;
      slug: string;
      altText: string;
      canonical: string;
      ogTitle: string;
      ogDescription: string;
      ogImage: string;
      twitterCard: string;
    }>()
    .notNull()
    .default({
      metaTitle: "",
      metaDescription: "",
      slug: "",
      altText: "",
      canonical: "",
      ogTitle: "",
      ogDescription: "",
      ogImage: "",
      twitterCard: "",
    }),
  suggestions: jsonb("suggestions").$type<string[]>().notNull().default([]),
  serpPreview: jsonb("serp_preview")
    .$type<{ title: string; url: string; description: string }>()
    .notNull()
    .default({ title: "", url: "", description: "" }),
  analyzedAt: timestamp("analyzed_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const internalLinkResult = pgTable("internal_link_result", {
  id: uuid("id").primaryKey().defaultRandom(),
  articleId: uuid("article_id")
    .notNull()
    .references(() => article.id, { onDelete: "cascade" }),
  articleTitle: text("article_title").notNull().default(""),
  suggestions: jsonb("suggestions")
    .$type<
      {
        id: string;
        targetArticleId: string;
        targetTitle: string;
        anchorText: string;
        position: string;
        relevance: number;
        type: string;
      }[]
    >()
    .notNull()
    .default([]),
  totalLinks: integer("total_links").notNull().default(0),
  coveragePercent: integer("coverage_percent").notNull().default(0),
  analyzedAt: timestamp("analyzed_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const schemaDocument = pgTable("schema_document", {
  id: uuid("id").primaryKey().defaultRandom(),
  articleId: uuid("article_id").references(() => article.id, {
    onDelete: "set null",
  }),
  type: text("type", {
    enum: [
      "Organization",
      "Article",
      "FAQ",
      "Service",
      "BreadcrumbList",
      "LocalBusiness",
      "Person",
      "WebSite",
    ],
  }).notNull(),
  jsonLd: jsonb("json_ld").$type<Record<string, unknown>>().notNull(),
  isValid: boolean("is_valid").notNull().default(false),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const imageRecord = pgTable("image_record", {
  id: uuid("id").primaryKey().defaultRandom(),
  articleId: uuid("article_id")
    .notNull()
    .references(() => article.id, { onDelete: "cascade" }),
  articleTitle: text("article_title").notNull().default(""),
  style: text("style", {
    enum: ["featured", "infographic", "illustration", "thumbnail"],
  }).notNull(),
  prompt: text("prompt").notNull().default(""),
  imageUrl: text("image_url").notNull(),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
