import {
  pgTable,
  uuid,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { article } from "./articles";
import { user } from "./auth";

export const publishJob = pgTable("publish_job", {
  id: uuid("id").primaryKey().defaultRandom(),
  articleId: uuid("article_id")
    .notNull()
    .references(() => article.id, { onDelete: "cascade" }),
  articleTitle: text("article_title").notNull().default(""),
  platform: text("platform", {
    enum: ["wordpress", "laravel", "markdown", "html"],
  }).notNull(),
  status: text("status", {
    enum: ["pending", "publishing", "published", "failed"],
  })
    .notNull()
    .default("pending"),
  url: text("url"),
  error: text("error"),
  publishedAt: timestamp("published_at"),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
