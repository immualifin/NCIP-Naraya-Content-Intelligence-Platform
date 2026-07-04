import type { InternalLinkResult } from "@/lib/types";

export const mockInternalLinks: InternalLinkResult[] = [
  {
    id: "il-1",
    articleId: "art-1",
    articleTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia",
    suggestions: [
      { id: "link-1", targetArticleId: "art-7", targetTitle: "Managed IT Services: Solusi Hemat Biaya untuk Bisnis Jakarta", anchorText: "Managed Security Services", position: "body", relevance: 95, type: "service" },
      { id: "link-2", targetArticleId: "art-2", targetTitle: "Strategi Migrasi Cloud untuk Enterprise: Panduan Step-by-Step", anchorText: "keamanan dalam cloud migration", position: "body", relevance: 85, type: "article" },
      { id: "link-3", targetArticleId: "art-8", targetTitle: "5G untuk Enterprise: Use Cases dan Peluang di Indonesia", anchorText: "keamanan jaringan 5G", position: "conclusion", relevance: 72, type: "article" },
      { id: "link-4", targetArticleId: "art-3", targetTitle: "Transformasi Digital: Strategi dan Implementasi untuk Bisnis Indonesia", anchorText: "keamanan dalam transformasi digital", position: "body", relevance: 80, type: "article" },
      { id: "link-5", targetArticleId: "", targetTitle: "Managed Security Services", anchorText: "layanan keamanan terkelola", position: "body", relevance: 90, type: "service" },
    ],
    totalLinks: 8,
    coveragePercent: 92,
    analyzedAt: "2026-06-25T09:30:00Z",
  },
  {
    id: "il-2",
    articleId: "art-2",
    articleTitle: "Strategi Migrasi Cloud untuk Enterprise: Panduan Step-by-Step",
    suggestions: [
      { id: "link-6", targetArticleId: "art-1", targetTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia", anchorText: "keamanan jaringan enterprise", position: "body", relevance: 85, type: "article" },
      { id: "link-7", targetArticleId: "art-5", targetTitle: "Memahami Standar Data Center Tier 3 untuk Bisnis di Indonesia", anchorText: "data center tier 3", position: "body", relevance: 80, type: "article" },
      { id: "link-8", targetArticleId: "", targetTitle: "Cloud Solutions", anchorText: "layanan cloud Naraya", position: "conclusion", relevance: 95, type: "service" },
    ],
    totalLinks: 6,
    coveragePercent: 85,
    analyzedAt: "2026-06-26T08:30:00Z",
  },
];
