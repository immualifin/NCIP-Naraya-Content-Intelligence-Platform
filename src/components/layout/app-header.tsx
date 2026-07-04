"use client";

import { ThemeToggle } from "./theme-toggle";
import { PersonaSwitcher } from "./persona-switcher";
import { MobileNav } from "./mobile-nav";
import { Search, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { usePersona } from "@/providers/persona-provider";
import { PERSONA_LABELS } from "@/lib/types/user";

export function AppHeader() {
  const { persona } = usePersona();

  return (
    <header className="sticky top-0 z-30 h-14 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-full items-center gap-4 px-4 md:px-6">
        {/* Mobile nav trigger */}
        <MobileNav />

        {/* Spacer for mobile */}
        <div className="flex-1 md:flex-none" />

        {/* Search - hidden on mobile */}
        <div className="hidden md:flex flex-1 max-w-md">
          <Button variant="outline" size="sm" className="w-full justify-start text-muted-foreground text-sm" asChild>
            <a href="/keywords">
              <Search className="h-4 w-4 mr-2" />
              Search keywords, articles...
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Persona switcher */}
          <div className="hidden md:block">
            <PersonaSwitcher />
          </div>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <Bell className="h-5 w-5" />
          </Button>

          {/* Theme */}
          <ThemeToggle />

          {/* Avatar */}
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs bg-primary/10 text-primary font-semibold">
              {PERSONA_LABELS[persona].charAt(0)}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
