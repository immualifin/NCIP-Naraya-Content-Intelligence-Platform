"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Globe, TrendingUp } from "lucide-react";
import { queryKeys } from "@/lib/query-keys";

export default function CitationsPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.analytics.citations(),
    queryFn: () => fetch("/api/analytics").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div>
      <PageHeader title="AI Citation Tracking" description="Pantau seberapa sering konten Anda dikutip oleh AI search engine.">
        <Button variant="outline" asChild><Link href="/analytics"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Citations</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">342</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Platforms</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">3</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Growth</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-green-600">+12.8%</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Globe className="h-4 w-4" /> Citations by Platform</CardTitle></CardHeader>
        <CardContent className="h-64 flex items-center justify-center text-muted-foreground">
          <TrendingUp className="h-8 w-8 mr-2" /> Citation chart renders with Recharts
        </CardContent>
      </Card>
    </div>
  );
}
