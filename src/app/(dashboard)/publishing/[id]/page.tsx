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
import { PUBLISH_STATUS_LABELS, PUBLISH_STATUS_COLORS } from "@/lib/constants";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import type { PublishJob } from "@/lib/types/publishing";
import { queryKeys } from "@/lib/query-keys";

export default function PublishDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.publishing.detail(id),
    queryFn: () => fetch(`/api/publishing/${id}`).then(r => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const job: PublishJob = data?.data;
  if (!job) return <ErrorState title="Not Found" />;

  return (
    <div>
      <PageHeader title={job.articleTitle}>
        <Button variant="outline" asChild><Link href="/publishing"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <Card>
        <CardHeader><CardTitle>Publish Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><span className="text-muted-foreground">Platform:</span> <span className="font-medium capitalize">{job.platform}</span></div>
            <div><span className="text-muted-foreground">Status:</span> <Badge className={PUBLISH_STATUS_COLORS[job.status]} variant="secondary">{PUBLISH_STATUS_LABELS[job.status]}</Badge></div>
            <div><span className="text-muted-foreground">Created:</span> <span>{formatDateTime(job.createdAt)}</span></div>
            <div><span className="text-muted-foreground">Published:</span> <span>{job.publishedAt ? formatDateTime(job.publishedAt) : "-"}</span></div>
            {job.url && <div className="col-span-2"><span className="text-muted-foreground">URL:</span> <a href={job.url} target="_blank" className="text-primary hover:underline ml-1"><ExternalLink className="h-3 w-3 inline mr-1" />{job.url}</a></div>}
            {job.error && <div className="col-span-2"><span className="text-muted-foreground">Error:</span> <span className="text-red-600 ml-1">{job.error}</span></div>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
