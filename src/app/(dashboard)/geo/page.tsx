"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScoreGauge } from "@/components/shared/score-gauge";
import { formatRelativeTime } from "@/lib/format";
import { TrendingUp, Eye, CheckCircle, XCircle } from "lucide-react";
import type { GeoResult } from "@/lib/types/geo";
import { queryKeys } from "@/lib/query-keys";

export default function GeoPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.geo.lists(),
    queryFn: () => fetch("/api/geo").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div>
      <PageHeader title="GEO Optimizer" description="Generative Engine Optimization analysis and suggestions." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(data?.data || []).map((result: GeoResult) => {
          const passed = result.checklist.filter(c => c.passed).length;
          const total = result.checklist.length;
          return (
            <Card key={result.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <ScoreGauge score={result.score} size="sm" />
                  <Badge variant="secondary" className={result.score >= 90 ? "bg-green-100 text-green-700" : result.score >= 70 ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700"}>{result.score >= 90 ? "Excellent" : result.score >= 70 ? "Good" : "Needs Work"}</Badge>
                </div>
                <Link href={`/geo/${result.id}`} className="font-semibold text-sm hover:text-primary line-clamp-2">{result.articleTitle}</Link>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm mb-3">
                  <span className="flex items-center gap-1 text-green-600"><CheckCircle className="h-3.5 w-3.5" /> {passed}</span>
                  <span className="flex items-center gap-1 text-red-600"><XCircle className="h-3.5 w-3.5" /> {total - passed}</span>
                  <span className="text-muted-foreground text-xs ml-auto">{formatRelativeTime(result.analyzedAt)}</span>
                </div>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link href={`/geo/${result.id}`}><Eye className="h-4 w-4 mr-1" /> View Analysis</Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
