import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";
import { user } from "./auth";

export const keyword = pgTable("keyword", {
  id: uuid("id").primaryKey().defaultRandom(),
  keyword: text("keyword").notNull(),
  cluster: text("cluster").notNull(),
  volume: integer("volume").notNull().default(0),
  difficulty: integer("difficulty").notNull().default(0),
  intent: text("intent", {
    enum: ["informational", "navigational", "transactional", "commercial"],
  }).notNull(),
  priority: text("priority", { enum: ["high", "medium", "low"] })
    .notNull()
    .default("medium"),
  trend: text("trend", { enum: ["up", "stable", "down"] })
    .notNull()
    .default("stable"),
  source: text("source", {
    enum: [
      "google_suggest",
      "google_trends",
      "people_also_ask",
      "search_console",
      "competitor",
      "reddit",
      "news",
    ],
  })
    .notNull()
    .default("google_suggest"),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
