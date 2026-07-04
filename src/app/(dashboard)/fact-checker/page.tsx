"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CLAIM_STATUS_LABELS, CLAIM_STATUS_COLORS } from "@/lib/constants";
import { formatRelativeTime } from "@/lib/format";
import { ShieldCheck, CheckCircle, AlertTriangle, XCircle, Eye } from "lucide-react";
import type { FactCheckResult } from "@/lib/types/fact-check";
import { queryKeys } from "@/lib/query-keys";

export default function FactCheckerPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.factCheck.lists(),
    queryFn: () => fetch("/api/fact-check").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div>
      <PageHeader title="Fact Checker" description="Verifikasi fakta artikel terhadap Knowledge Base." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(data?.data || []).map((result: FactCheckResult) => (
          <Card key={result.id}>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge className={result.overallStatus === "passed" ? "bg-green-100 text-green-700" : result.overallStatus === "need_review" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"} variant="secondary">{result.overallStatus.replace("_", " ")}</Badge>
                <span className="text-xs text-muted-foreground">{result.claims.length} claims</span>
              </div>
              <Link href={`/fact-checker/${result.id}`} className="font-semibold text-sm hover:text-primary line-clamp-2">{result.articleTitle}</Link>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="text-center"><CheckCircle className="h-4 w-4 text-green-500 mx-auto" /><span className="text-xs font-bold text-green-600">{result.passedCount}</span><p className="text-[10px] text-muted-foreground">Passed</p></div>
                <div className="text-center"><AlertTriangle className="h-4 w-4 text-yellow-500 mx-auto" /><span className="text-xs font-bold text-yellow-600">{result.needReviewCount}</span><p className="text-[10px] text-muted-foreground">Review</p></div>
                <div className="text-center"><XCircle className="h-4 w-4 text-red-500 mx-auto" /><span className="text-xs font-bold text-red-600">{result.warningCount}</span><p className="text-[10px] text-muted-foreground">Warning</p></div>
              </div>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <Link href={`/fact-checker/${result.id}`}><Eye className="h-4 w-4 mr-1" /> View Details</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
