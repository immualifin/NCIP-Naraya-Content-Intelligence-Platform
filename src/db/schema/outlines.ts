import {
  pgTable,
  uuid,
  text,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";
import { topic } from "./topics";
import { user } from "./auth";

export const outline = pgTable("outline", {
  id: uuid("id").primaryKey().defaultRandom(),
  topicId: uuid("topic_id").references(() => topic.id, { onDelete: "set null" }),
  topicTitle: text("topic_title").notNull(),
  title: text("title").notNull(),
  introduction: text("introduction").notNull().default(""),
  sections: jsonb("sections")
    .$type<
      {
        id: string;
        level: "h2" | "h3";
        title: string;
        keyPoints: string[];
      }[]
    >()
    .notNull()
    .default([]),
  faq: jsonb("faq").$type<string[]>().notNull().default([]),
  summary: text("summary").notNull().default(""),
  status: text("status", { enum: ["draft", "approved", "in_use"] })
    .notNull()
    .default("draft"),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
