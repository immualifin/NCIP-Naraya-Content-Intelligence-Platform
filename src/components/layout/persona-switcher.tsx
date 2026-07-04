"use client";

import { usePersona } from "@/providers/persona-provider";
import { PERSONA_LABELS } from "@/lib/types/user";
import type { UserPersona } from "@/lib/types/user";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User } from "lucide-react";

const PERSONAS: UserPersona[] = ["admin", "content_manager", "marketing", "ai_agent"];

export function PersonaSwitcher() {
  const { persona, setPersona } = usePersona();

  return (
    <Select value={persona} onValueChange={(v) => setPersona(v as UserPersona)}>
      <SelectTrigger className="w-[180px] h-8 text-xs">
        <User className="h-3.5 w-3.5 mr-1.5" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {PERSONAS.map((p) => (
          <SelectItem key={p} value={p} className="text-xs">
            {PERSONA_LABELS[p]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
