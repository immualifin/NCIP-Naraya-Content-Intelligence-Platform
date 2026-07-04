export type ImageStyle = "featured" | "infographic" | "illustration" | "thumbnail";

export interface ImageRecord {
  id: string;
  articleId: string;
  articleTitle: string;
  style: ImageStyle;
  prompt: string;
  imageUrl: string;
  createdAt: string;
}
