export type PublishStatus = "pending" | "publishing" | "published" | "failed";
export type Platform = "wordpress" | "laravel" | "markdown" | "html";

export interface PlatformConfig {
  platform: Platform;
  isConnected: boolean;
  url: string;
  apiKey?: string;
  lastSynced?: string;
}

export interface PublishJob {
  id: string;
  articleId: string;
  articleTitle: string;
  platform: Platform;
  status: PublishStatus;
  url?: string;
  error?: string;
  publishedAt?: string;
  createdAt: string;
}
