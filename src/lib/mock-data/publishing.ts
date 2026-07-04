import type { PublishJob, PlatformConfig } from "@/lib/types";

export const mockPublishJobs: PublishJob[] = [
  { id: "pub-1", articleId: "art-1", articleTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia", platform: "wordpress", status: "published", url: "https://naraya.co.id/panduan-keamanan-jaringan-enterprise-indonesia", publishedAt: "2026-06-25T10:00:00Z", createdAt: "2026-06-25T09:50:00Z" },
  { id: "pub-2", articleId: "art-2", articleTitle: "Strategi Migrasi Cloud untuk Enterprise: Panduan Step-by-Step", platform: "wordpress", status: "published", url: "https://naraya.co.id/strategi-migrasi-cloud-enterprise", publishedAt: "2026-06-26T09:00:00Z", createdAt: "2026-06-26T08:50:00Z" },
  { id: "pub-3", articleId: "art-7", articleTitle: "Managed IT Services: Solusi Hemat Biaya untuk Bisnis Jakarta", platform: "laravel", status: "published", url: "https://naraya.co.id/managed-it-services-jakarta-solusi-bisnis", publishedAt: "2026-06-20T08:00:00Z", createdAt: "2026-06-20T07:50:00Z" },
  { id: "pub-4", articleId: "art-3", articleTitle: "Transformasi Digital: Strategi dan Implementasi untuk Bisnis Indonesia", platform: "wordpress", status: "pending", createdAt: "2026-06-28T00:00:00Z" },
  { id: "pub-5", articleId: "art-8", articleTitle: "5G untuk Enterprise: Use Cases dan Peluang di Indonesia", platform: "wordpress", status: "pending", createdAt: "2026-06-28T00:00:00Z" },
  { id: "pub-6", articleId: "art-4", articleTitle: "SD-WAN: Solusi Jaringan Modern untuk Perusahaan Indonesia", platform: "markdown", status: "failed", error: "Invalid markdown formatting in section 3", createdAt: "2026-06-27T00:00:00Z" },
];

export const mockPlatformConfigs: PlatformConfig[] = [
  { platform: "wordpress", isConnected: true, url: "https://naraya.co.id", apiKey: "wp_***", lastSynced: "2026-06-28T00:00:00Z" },
  { platform: "laravel", isConnected: true, url: "https://cms.naraya.co.id", apiKey: "lrv_***", lastSynced: "2026-06-28T00:00:00Z" },
  { platform: "markdown", isConnected: true, url: "/exports/markdown", lastSynced: "2026-06-27T00:00:00Z" },
  { platform: "html", isConnected: true, url: "/exports/html", lastSynced: "2026-06-27T00:00:00Z" },
];
