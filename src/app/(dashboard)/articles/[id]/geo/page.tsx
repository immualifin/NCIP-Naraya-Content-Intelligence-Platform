"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { queryKeys } from "@/lib/query-keys";
import { GEO_CHECKLIST_CATEGORIES } from "@/lib/constants";
import { ScoreGauge } from "@/components/shared/score-gauge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle } from "lucide-react";
import type { GeoResult } from "@/lib/types/geo";

export default function ArticleGeoPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.geo.lists(),
    queryFn: () => fetch("/api/geo").then(r => r.json()),
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const result = (data?.data || []).find((r: GeoResult) => r.articleId === id);

  if (!result) {
    return (
      <div>
        <PageHeader title="GEO Analysis"><Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button></PageHeader>
        <Card><CardContent className="p-12 text-center text-muted-foreground"><p>No GEO analysis yet.</p><Button className="mt-4">Run GEO Analysis</Button></CardContent></Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="GEO Analysis">
        <Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card><CardHeader><CardTitle>GEO Checklist</CardTitle></CardHeader><CardContent className="space-y-3">
            {result.checklist.map((item: {id:string; label:string; passed:boolean; category:string; description:string}) => (
              <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                {item.passed ? <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" /> : <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />}
                <div className="flex-1"><div className="flex items-center gap-2"><span className="font-medium text-sm">{item.label}</span><Badge variant="secondary" className="text-[10px]">{GEO_CHECKLIST_CATEGORIES[item.category] || item.category}</Badge></div><p className="text-xs text-muted-foreground mt-0.5">{item.description}</p></div>
              </div>
            ))}
          </CardContent></Card>
        </div>
        <div><Card><CardContent className="pt-6 flex flex-col items-center"><ScoreGauge score={result.score} size="lg" label="GEO Score" /></CardContent></Card></div>
      </div>
    </div>
  );
}
