export type KBType =
  | "company"
  | "history"
  | "vision"
  | "mission"
  | "services"
  | "portfolio"
  | "clients"
  | "faq"
  | "coverage_area"
  | "technologies"
  | "partners"
  | "pricing"
  | "case_study"
  | "certification"
  | "contact"
  | "office"
  | "team";

export const KB_TYPE_LABELS: Record<KBType, string> = {
  company: "Company",
  history: "History",
  vision: "Vision",
  mission: "Mission",
  services: "Services",
  portfolio: "Portfolio",
  clients: "Clients",
  faq: "FAQ",
  coverage_area: "Coverage Area",
  technologies: "Technologies",
  partners: "Partners",
  pricing: "Pricing",
  certification: "Certification",
  case_study: "Case Study",
  contact: "Contact",
  office: "Office",
  team: "Team",
};

export interface KnowledgeBaseEntry {
  id: string;
  type: KBType;
  title: string;
  content: string;
  embedding?: number[];
  version: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface KBVersion {
  id: string;
  entryId: string;
  version: number;
  content: string;
  createdAt: string;
  createdBy: string;
}
