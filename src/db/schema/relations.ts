import { relations } from "drizzle-orm";
import { user, session, account, verification } from "./auth";
import { knowledgeBaseEntry, kbVersion } from "./knowledge-base";
import { keyword } from "./keywords";
import { topic } from "./topics";
import { outline } from "./outlines";
import { article, articleVersion } from "./articles";
import {
  geoResult,
  factCheckResult,
  seoResult,
  internalLinkResult,
  schemaDocument,
  imageRecord,
} from "./optimization";
import { publishJob } from "./publishing";
import {
  analyticsArticlePerformance,
} from "./analytics";

// ── Auth ──
export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
  knowledgeBaseEntries: many(knowledgeBaseEntry),
  keywords: many(keyword),
  topics: many(topic),
  outlines: many(outline),
  articles: many(article),
  articleVersions: many(articleVersion),
  schemaDocuments: many(schemaDocument),
  imageRecords: many(imageRecord),
  publishJobs: many(publishJob),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, { fields: [session.userId], references: [user.id] }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, { fields: [account.userId], references: [user.id] }),
}));

// ── Knowledge Base ──
export const knowledgeBaseEntryRelations = relations(
  knowledgeBaseEntry,
  ({ one, many }) => ({
    user: one(user, {
      fields: [knowledgeBaseEntry.userId],
      references: [user.id],
    }),
    versions: many(kbVersion),
  })
);

export const kbVersionRelations = relations(kbVersion, ({ one }) => ({
  entry: one(knowledgeBaseEntry, {
    fields: [kbVersion.entryId],
    references: [knowledgeBaseEntry.id],
  }),
}));

// ── Keywords ──
export const keywordRelations = relations(keyword, ({ one, many }) => ({
  user: one(user, { fields: [keyword.userId], references: [user.id] }),
  topics: many(topic),
}));

// ── Topics ──
export const topicRelations = relations(topic, ({ one, many }) => ({
  keyword: one(keyword, { fields: [topic.keywordId], references: [keyword.id] }),
  user: one(user, { fields: [topic.userId], references: [user.id] }),
  outlines: many(outline),
  articles: many(article),
}));

// ── Outlines ──
export const outlineRelations = relations(outline, ({ one, many }) => ({
  topic: one(topic, { fields: [outline.topicId], references: [topic.id] }),
  user: one(user, { fields: [outline.userId], references: [user.id] }),
  articles: many(article),
}));

// ── Articles ──
export const articleRelations = relations(article, ({ one, many }) => ({
  topic: one(topic, { fields: [article.topicId], references: [topic.id] }),
  outline: one(outline, {
    fields: [article.outlineId],
    references: [outline.id],
  }),
  user: one(user, { fields: [article.userId], references: [user.id] }),
  versions: many(articleVersion),
  geoResults: many(geoResult),
  factChecks: many(factCheckResult),
  seoResults: many(seoResult),
  internalLinks: many(internalLinkResult),
  images: many(imageRecord),
  publishJobs: many(publishJob),
  performance: many(analyticsArticlePerformance),
}));

export const articleVersionRelations = relations(
  articleVersion,
  ({ one }) => ({
    article: one(article, {
      fields: [articleVersion.articleId],
      references: [article.id],
    }),
    user: one(user, {
      fields: [articleVersion.userId],
      references: [user.id],
    }),
  })
);

// ── Optimization ──
export const geoResultRelations = relations(geoResult, ({ one }) => ({
  article: one(article, {
    fields: [geoResult.articleId],
    references: [article.id],
  }),
}));

export const factCheckResultRelations = relations(
  factCheckResult,
  ({ one }) => ({
    article: one(article, {
      fields: [factCheckResult.articleId],
      references: [article.id],
    }),
  })
);

export const seoResultRelations = relations(seoResult, ({ one }) => ({
  article: one(article, {
    fields: [seoResult.articleId],
    references: [article.id],
  }),
}));

export const internalLinkResultRelations = relations(
  internalLinkResult,
  ({ one }) => ({
    article: one(article, {
      fields: [internalLinkResult.articleId],
      references: [article.id],
    }),
  })
);

export const schemaDocumentRelations = relations(
  schemaDocument,
  ({ one }) => ({
    article: one(article, {
      fields: [schemaDocument.articleId],
      references: [article.id],
    }),
    user: one(user, {
      fields: [schemaDocument.userId],
      references: [user.id],
    }),
  })
);

export const imageRecordRelations = relations(imageRecord, ({ one }) => ({
  article: one(article, {
    fields: [imageRecord.articleId],
    references: [article.id],
  }),
  user: one(user, {
    fields: [imageRecord.userId],
    references: [user.id],
  }),
}));

// ── Publishing ──
export const publishJobRelations = relations(publishJob, ({ one }) => ({
  article: one(article, {
    fields: [publishJob.articleId],
    references: [article.id],
  }),
  user: one(user, {
    fields: [publishJob.userId],
    references: [user.id],
  }),
}));

// ── Analytics ──
export const analyticsArticlePerformanceRelations = relations(
  analyticsArticlePerformance,
  ({ one }) => ({
    article: one(article, {
      fields: [analyticsArticlePerformance.articleId],
      references: [article.id],
    }),
  })
);
