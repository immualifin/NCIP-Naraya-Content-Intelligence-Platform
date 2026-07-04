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
import { MarkdownRenderer } from "@/components/shared/markdown-renderer";
import { KB_TYPE_LABELS } from "@/lib/types/knowledge-base";
import type { KnowledgeBaseEntry, KBVersion } from "@/lib/types/knowledge-base";
import { formatDateTime } from "@/lib/format";
import { ArrowLeft, Edit, Clock } from "lucide-react";
import { queryKeys } from "@/lib/query-keys";

export default function KnowledgeBaseDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.knowledgeBase.detail(id),
    queryFn: () => fetch(`/api/knowledge-base/${id}`).then((r) => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const entry: KnowledgeBaseEntry = data?.data;
  if (!entry) return <ErrorState title="Not Found" message="Entry not found." />;

  return (
    <div>
      <PageHeader title={entry.title} description={`${KB_TYPE_LABELS[entry.type] || entry.type} • Version ${entry.version}`}>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/knowledge-base">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/knowledge-base/${entry.id}/edit`}>
              <Edit className="h-4 w-4 mr-1" /> Edit
            </Link>
          </Button>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Content</CardTitle>
            </CardHeader>
            <CardContent>
              <MarkdownRenderer content={entry.content} />
            </CardContent>
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type</span>
                <Badge variant="secondary">{KB_TYPE_LABELS[entry.type]}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Version</span>
                <span>v{entry.version}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created</span>
                <span>{formatDateTime(entry.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Updated</span>
                <span>{formatDateTime(entry.updatedAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created By</span>
                <span>{entry.createdBy}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="h-4 w-4" /> Version History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[3, 2, 1].map((v) => (
                  <div key={v} className={`flex items-center justify-between text-sm ${v === entry.version ? "font-medium" : "text-muted-foreground"}`}>
                    <span>Version {v}</span>
                    <span>{v === entry.version ? "(current)" : ""}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
