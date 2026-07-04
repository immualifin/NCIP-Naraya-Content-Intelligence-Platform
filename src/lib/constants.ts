import type { UserPersona } from "@/lib/types/user";
import {
  BarChart3,
  BookOpen,
  Search,
  Lightbulb,
  ListTree,
  FileText,
  ShieldCheck,
  CheckCircle2,
  SearchCheck,
  Link2,
  Code2,
  ImageIcon,
  Send,
  TrendingUp,
  Settings,
  type LucideIcon,
} from "lucide-react";

export const APP_NAME = "Naraya Content Intelligence Platform";
export const APP_SHORT_NAME = "NCIP";
export const APP_DESCRIPTION = "AI GEO Article Automation System untuk PT. Naraya Telematika";

export interface NavGroup {
  title: string;
  icon: LucideIcon;
  items: NavItem[];
  defaultOpen?: boolean;
}

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  personas: UserPersona[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    title: "Intelligence",
    icon: Search,
    defaultOpen: true,
    items: [
      { title: "Knowledge Base", href: "/knowledge-base", icon: BookOpen, personas: ["admin", "content_manager"] },
      { title: "Keywords", href: "/keywords", icon: Search, personas: ["admin", "content_manager", "marketing"] },
      { title: "Topics", href: "/topics", icon: Lightbulb, personas: ["admin", "content_manager", "marketing"] },
    ],
  },
  {
    title: "Production",
    icon: FileText,
    defaultOpen: true,
    items: [
      { title: "Outlines", href: "/outlines", icon: ListTree, personas: ["admin", "content_manager"] },
      { title: "Articles", href: "/articles", icon: FileText, personas: ["admin", "content_manager", "marketing", "ai_agent"] },
    ],
  },
  {
    title: "Optimization",
    icon: ShieldCheck,
    defaultOpen: false,
    items: [
      { title: "GEO Optimizer", href: "/geo", icon: TrendingUp, personas: ["admin", "content_manager", "marketing"] },
      { title: "Fact Checker", href: "/fact-checker", icon: CheckCircle2, personas: ["admin", "content_manager"] },
      { title: "SEO Optimizer", href: "/seo", icon: SearchCheck, personas: ["admin", "content_manager", "marketing"] },
      { title: "Internal Links", href: "/internal-links", icon: Link2, personas: ["admin", "content_manager"] },
      { title: "Schema Gen.", href: "/schema", icon: Code2, personas: ["admin", "content_manager"] },
      { title: "Image Gen.", href: "/images", icon: ImageIcon, personas: ["admin", "content_manager", "marketing"] },
    ],
  },
  {
    title: "Operations",
    icon: Settings,
    defaultOpen: false,
    items: [
      { title: "Publishing", href: "/publishing", icon: Send, personas: ["admin", "content_manager"] },
      { title: "Analytics", href: "/analytics", icon: BarChart3, personas: ["admin", "content_manager", "marketing"] },
    ],
  },
];

export const ARTICLE_STATUS_LABELS: Record<string, string> = {
  draft: "Draft",
  review: "In Review",
  optimized: "Optimized",
  published: "Published",
  archived: "Archived",
};

export const ARTICLE_STATUS_COLORS: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  review: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  optimized: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  published: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  archived: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export const CLAIM_STATUS_LABELS: Record<string, string> = {
  passed: "Passed",
  need_review: "Need Review",
  warning: "Warning",
  failed: "Failed",
};

export const CLAIM_STATUS_COLORS: Record<string, string> = {
  passed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  need_review: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  warning: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  failed: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export const PUBLISH_STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  publishing: "Publishing",
  published: "Published",
  failed: "Failed",
};

export const PUBLISH_STATUS_COLORS: Record<string, string> = {
  pending: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  publishing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  published: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  failed: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export const GEO_CHECKLIST_CATEGORIES: Record<string, string> = {
  definition: "Definition First",
  structure: "Structure & Headings",
  entities: "Entity Coverage",
  readability: "Readability & Language",
  links: "Internal Links",
  schema: "Schema & Metadata",
};
