export type SchemaType =
  | "Organization"
  | "Article"
  | "FAQ"
  | "Service"
  | "BreadcrumbList"
  | "LocalBusiness"
  | "Person"
  | "WebSite";

export interface SchemaDocument {
  id: string;
  articleId?: string;
  type: SchemaType;
  jsonLd: Record<string, unknown>;
  isValid: boolean;
  createdAt: string;
}
