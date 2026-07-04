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
import { ArrowLeft, Edit, Target, Users, Clock, FileText } from "lucide-react";
import { formatDateTime, formatReadingTime } from "@/lib/format";
import type { Topic } from "@/lib/types/topic";
import { queryKeys } from "@/lib/query-keys";

const statusColors: Record<string, string> = {
  published: "bg-green-100 text-green-700", in_progress: "bg-blue-100 text-blue-700",
  drafted: "bg-yellow-100 text-yellow-700", outlined: "bg-purple-100 text-purple-700",
  planned: "bg-gray-100 text-gray-700",
};

export default function TopicDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.topics.detail(id),
    queryFn: () => fetch(`/api/topics/${id}`).then(r => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const topic: Topic = data?.data;
  if (!topic) return <ErrorState title="Not Found" />;

  return (
    <div>
      <PageHeader title={topic.title}>
        <div className="flex gap-2">
          <Button variant="outline" asChild><Link href="/topics"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
          <Button variant="outline" asChild><Link href={`/topics/${topic.id}/edit`}><Edit className="h-4 w-4 mr-1" /> Edit</Link></Button>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground flex items-center gap-1"><Target className="h-4 w-4" /> Status</CardTitle></CardHeader><CardContent><Badge className={statusColors[topic.status]} variant="secondary">{topic.status.replace("_", " ")}</Badge></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground flex items-center gap-1"><Users className="h-4 w-4" /> Audience</CardTitle></CardHeader><CardContent><p className="font-medium">{topic.targetAudience}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="h-4 w-4" /> Reading Time</CardTitle></CardHeader><CardContent><p className="font-medium">{formatReadingTime(topic.readingTime)}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground flex items-center gap-1"><FileText className="h-4 w-4" /> Intent</CardTitle></CardHeader><CardContent><Badge variant="secondary">{topic.intent}</Badge></CardContent></Card>
      </div>

      <Card className="mb-6">
        <CardHeader><CardTitle>Details</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Primary Keyword</span><span className="font-medium">{topic.primaryKeyword}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Secondary Keywords</span><span>{topic.secondaryKeywords.join(", ") || "-"}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Slug</span><span className="font-mono text-xs">{topic.slug}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">CTA</span><span>{topic.cta}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Created</span><span>{formatDateTime(topic.createdAt)}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Updated</span><span>{formatDateTime(topic.updatedAt)}</span></div>
        </CardContent>
      </Card>
    </div>
  );
}
