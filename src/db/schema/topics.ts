import {
  pgTable,
  uuid,
  text,
  integer,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";
import { keyword } from "./keywords";
import { user } from "./auth";

export const topic = pgTable("topic", {
  id: uuid("id").primaryKey().defaultRandom(),
  keywordId: uuid("keyword_id").references(() => keyword.id, {
    onDelete: "set null",
  }),
  keywordName: text("keyword_name").notNull(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  primaryKeyword: text("primary_keyword").notNull(),
  secondaryKeywords: jsonb("secondary_keywords").$type<string[]>().notNull().default([]),
  intent: text("intent").notNull().default("informational"),
  targetAudience: text("target_audience").notNull().default(""),
  readingTime: integer("reading_time").notNull().default(0),
  cta: text("cta").notNull().default(""),
  status: text("status", {
    enum: ["planned", "in_progress", "outlined", "drafted", "published"],
  })
    .notNull()
    .default("planned"),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
