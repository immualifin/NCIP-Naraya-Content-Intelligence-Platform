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
import { SearchCheck, Eye } from "lucide-react";
import type { SeoResult } from "@/lib/types/seo";
import { queryKeys } from "@/lib/query-keys";

export default function SeoPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.seo.lists(),
    queryFn: () => fetch("/api/seo").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div>
      <PageHeader title="SEO Optimizer" description="Optimasi meta title, description, dan metadata SEO." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(data?.data || []).map((result: SeoResult) => (
          <Card key={result.id}>
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <ScoreGauge score={result.score} size="sm" />
                <span className="text-xs text-muted-foreground">{formatRelativeTime(result.analyzedAt)}</span>
              </div>
              <Link href={`/seo/${result.id}`} className="font-semibold text-sm hover:text-primary line-clamp-2">{result.articleTitle}</Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-xs mb-3">
                <p className="text-muted-foreground truncate"><strong>Title:</strong> {result.meta.metaTitle}</p>
                <p className="text-muted-foreground truncate"><strong>Desc:</strong> {result.meta.metaDescription}</p>
              </div>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <Link href={`/seo/${result.id}`}><Eye className="h-4 w-4 mr-1" /> View SEO</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
