"use client";

import { createContext, useContext, useState, useCallback } from "react";
import type { UserPersona } from "@/lib/types/user";

interface PersonaContextType {
  persona: UserPersona;
  setPersona: (persona: UserPersona) => void;
  isPersona: (personas: UserPersona[]) => boolean;
}

const PersonaContext = createContext<PersonaContextType | undefined>(undefined);

const PERSONA_STORAGE_KEY = "ncip-persona";

function getInitialPersona(): UserPersona {
  if (typeof window === "undefined") return "content_manager";
  return (localStorage.getItem(PERSONA_STORAGE_KEY) as UserPersona) || "content_manager";
}

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [persona, setPersonaState] = useState<UserPersona>(getInitialPersona);

  const setPersona = useCallback((p: UserPersona) => {
    setPersonaState(p);
    localStorage.setItem(PERSONA_STORAGE_KEY, p);
  }, []);

  const isPersona = useCallback(
    (personas: UserPersona[]) => personas.includes(persona),
    [persona]
  );

  return (
    <PersonaContext.Provider value={{ persona, setPersona, isPersona }}>
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersona() {
  const context = useContext(PersonaContext);
  if (!context) {
    throw new Error("usePersona must be used within a PersonaProvider");
  }
  return context;
}
