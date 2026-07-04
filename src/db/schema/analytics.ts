import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";
import { article } from "./articles";

export const analyticsTraffic = pgTable("analytics_traffic", {
  id: uuid("id").primaryKey().defaultRandom(),
  date: timestamp("date").notNull(),
  visitors: integer("visitors").notNull().default(0),
  pageViews: integer("page_views").notNull().default(0),
  avgTimeOnPage: integer("avg_time_on_page").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const analyticsArticlePerformance = pgTable(
  "analytics_article_performance",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    articleId: uuid("article_id")
      .notNull()
      .references(() => article.id, { onDelete: "cascade" }),
    articleTitle: text("article_title").notNull(),
    traffic: integer("traffic").notNull().default(0),
    avgPosition: integer("avg_position").notNull().default(0),
    ctr: integer("ctr").notNull().default(0),
    geoScore: integer("geo_score").notNull().default(0),
    citations: integer("citations").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  }
);

export const analyticsCitation = pgTable("analytics_citation", {
  id: uuid("id").primaryKey().defaultRandom(),
  date: timestamp("date").notNull(),
  platform: text("platform").notNull(),
  count: integer("count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
