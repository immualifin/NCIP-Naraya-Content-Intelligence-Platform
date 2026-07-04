"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatRelativeTime } from "@/lib/format";
import { Link2, Eye, BarChart3 } from "lucide-react";
import type { InternalLinkResult } from "@/lib/types/internal-link";
import { queryKeys } from "@/lib/query-keys";

export default function InternalLinksPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.internalLinks.lists(),
    queryFn: () => fetch("/api/internal-links").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div>
      <PageHeader title="Internal Links" description="Analyze and manage internal link structure." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Avg Coverage</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-green-600">88%</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Suggestions</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">13</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Articles Analyzed</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">2</p></CardContent></Card>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(data?.data || []).map((result: InternalLinkResult) => (
          <Card key={result.id}>
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">{result.coveragePercent}% coverage</Badge>
                <span className="text-xs text-muted-foreground">{result.suggestions.length} suggestions</span>
              </div>
              <Link href={`/internal-links/${result.id}`} className="font-semibold text-sm hover:text-primary line-clamp-1">{result.articleTitle}</Link>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <Link href={`/internal-links/${result.id}`}><Eye className="h-4 w-4 mr-1" /> View Suggestions</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
