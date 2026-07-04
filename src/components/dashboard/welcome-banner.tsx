"use client";

import { usePersona } from "@/providers/persona-provider";
import { PERSONA_LABELS } from "@/lib/types/user";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Plus } from "lucide-react";

export function WelcomeBanner() {
  const { persona } = usePersona();
  const personaLabel = PERSONA_LABELS[persona];

  return (
    <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Selamat Datang, {personaLabel}!</h2>
            <p className="text-primary-foreground/80 mt-1 text-sm">
              {persona === "admin"
                ? "Kelola knowledge base dan pantau performa platform."
                : persona === "content_manager"
                ? "Review dan optimasi artikel sebelum publish."
                : persona === "marketing"
                ? "Pantau performa artikel dan traffic organik."
                : "Generate artikel berkualitas tinggi dengan AI."}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" asChild>
              <a href="/articles/new">
                <Plus className="h-4 w-4 mr-1" />
                New Article
              </a>
            </Button>
            <Button variant="secondary" size="sm" asChild>
              <a href="/keywords/discover">
                <Zap className="h-4 w-4 mr-1" />
                Discover Keywords
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
