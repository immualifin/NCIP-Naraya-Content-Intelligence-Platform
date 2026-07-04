"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreGauge } from "@/components/shared/score-gauge";
import { CheckCircle, XCircle, ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { formatDateTime, formatRelativeTime } from "@/lib/format";
import { GEO_CHECKLIST_CATEGORIES } from "@/lib/constants";
import type { GeoResult } from "@/lib/types/geo";
import { queryKeys } from "@/lib/query-keys";

export default function GeoDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.geo.detail(id),
    queryFn: () => fetch(`/api/geo/${id}`).then(r => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const result: GeoResult = data?.data;
  if (!result) return <ErrorState title="Not Found" />;

  return (
    <div>
      <PageHeader title={result.articleTitle} description={`GEO Score: ${result.score}`}>
        <Button variant="outline" asChild><Link href="/geo"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle>GEO Checklist</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {result.checklist.map(item => (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  {item.passed ? <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" /> : <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{item.label}</span>
                      <Badge variant="secondary" className="text-[10px]">{GEO_CHECKLIST_CATEGORIES[item.category] || item.category}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {result.suggestions.length > 0 && (
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Lightbulb className="h-4 w-4" /> Suggestions</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {result.suggestions.map(s => (
                  <div key={s.id} className="p-3 rounded-lg border">
                    <div className="flex items-center gap-2 mb-1"><Badge variant="secondary">{s.category}</Badge><span className="font-medium text-sm">{s.title}</span></div>
                    <p className="text-sm text-muted-foreground">{s.description}</p>
                    {s.suggestedText && <p className="text-sm bg-green-50 dark:bg-green-900/20 p-2 rounded mt-2 italic">{s.suggestedText}</p>}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="pt-6 flex flex-col items-center">
              <ScoreGauge score={result.score} size="lg" label="GEO Score" />
              <div className="w-full mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Passed</span><span className="font-medium text-green-600">{result.checklist.filter(c => c.passed).length}/{result.checklist.length}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Analyzed</span><span>{formatRelativeTime(result.analyzedAt)}</span></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
