export type UserPersona = "admin" | "content_manager" | "marketing" | "ai_agent";

export interface User {
  id: string;
  name: string;
  email: string;
  persona: UserPersona;
  avatar?: string;
}

export const PERSONA_LABELS: Record<UserPersona, string> = {
  admin: "Admin",
  content_manager: "Content Manager",
  marketing: "Marketing",
  ai_agent: "AI Agent",
};
