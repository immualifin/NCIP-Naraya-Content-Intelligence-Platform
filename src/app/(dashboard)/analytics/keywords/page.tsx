"use client";

import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Search, TrendingUp } from "lucide-react";

export default function KeywordAnalyticsPage() {
  return (
    <div>
      <PageHeader title="Keyword Performance">
        <Button variant="outline" asChild><Link href="/analytics"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>
      <Card>
        <CardHeader><CardTitle>Keyword Rankings</CardTitle></CardHeader>
        <CardContent className="h-64 flex items-center justify-center text-muted-foreground">
          <Search className="h-8 w-8 mr-2" /> Keyword ranking chart renders here with Recharts
        </CardContent>
      </Card>
    </div>
  );
}
