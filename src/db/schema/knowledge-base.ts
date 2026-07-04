import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
  customType,
} from "drizzle-orm/pg-core";
import { user } from "./auth";

/** Custom pgvector column — falls back to NULL if extension not available */
export const vector = customType<{
  data: number[];
  driverData: string;
}>({
  dataType() {
    return "vector(1536)";
  },
  fromDriver(value: string) {
    if (!value) return [];
    return value
      .replace(/[\[\]]/g, "")
      .split(",")
      .map(Number);
  },
  toDriver(value: number[]) {
    if (!value || value.length === 0) return null as unknown as string;
    return `[${value.join(",")}]`;
  },
});

export const knowledgeBaseEntry = pgTable("knowledge_base_entry", {
  id: uuid("id").primaryKey().defaultRandom(),
  type: text("type", {
    enum: [
      "company",
      "history",
      "vision",
      "mission",
      "services",
      "portfolio",
      "clients",
      "faq",
      "coverage_area",
      "technologies",
      "partners",
      "pricing",
      "case_study",
      "certification",
      "contact",
      "office",
      "team",
    ],
  }).notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  embedding: vector("embedding"),
  version: integer("version").notNull().default(1),
  createdBy: text("created_by").notNull(),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const kbVersion = pgTable("kb_version", {
  id: uuid("id").primaryKey().defaultRandom(),
  entryId: uuid("entry_id")
    .notNull()
    .references(() => knowledgeBaseEntry.id, { onDelete: "cascade" }),
  version: integer("version").notNull(),
  content: text("content").notNull(),
  createdBy: text("created_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
