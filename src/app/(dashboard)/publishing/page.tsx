"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PUBLISH_STATUS_LABELS, PUBLISH_STATUS_COLORS } from "@/lib/constants";
import { formatRelativeTime } from "@/lib/format";
import { Send, Settings, ExternalLink, AlertCircle } from "lucide-react";
import type { PublishJob } from "@/lib/types/publishing";
import { queryKeys } from "@/lib/query-keys";

export default function PublishingPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.publishing.lists(),
    queryFn: () => fetch("/api/publishing").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div>
      <PageHeader title="Publishing" description="Kelola publishing artikel ke berbagai platform.">
        <Button variant="outline" asChild><Link href="/publishing/settings"><Settings className="h-4 w-4 mr-1" /> Platform Settings</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[ {label:"Published", val:3, color:"text-green-600"}, {label:"Pending", val:2, color:"text-yellow-600"}, {label:"Failed", val:1, color:"text-red-600"}, {label:"Platforms", val:4, color:"text-blue-600"} ].map(s => (
          <Card key={s.label}><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">{s.label}</CardTitle></CardHeader><CardContent><p className={`text-2xl font-bold ${s.color}`}>{s.val}</p></CardContent></Card>
        ))}
      </div>

      <div className="rounded-md border">
        <table className="w-full">
          <thead><tr className="border-b bg-muted/50"><th className="text-left px-4 py-3 text-sm font-medium">Article</th><th className="text-left px-4 py-3 text-sm font-medium">Platform</th><th className="text-left px-4 py-3 text-sm font-medium">Status</th><th className="text-left px-4 py-3 text-sm font-medium">URL</th><th className="text-left px-4 py-3 text-sm font-medium">Date</th></tr></thead>
          <tbody>
            {(data?.data || []).map((job: PublishJob) => (
              <tr key={job.id} className="border-b hover:bg-muted/30">
                <td className="px-4 py-3 text-sm font-medium">{job.articleTitle}</td>
                <td className="px-4 py-3 text-sm capitalize">{job.platform}</td>
                <td className="px-4 py-3"><Badge className={PUBLISH_STATUS_COLORS[job.status]} variant="secondary">{PUBLISH_STATUS_LABELS[job.status]}</Badge></td>
                <td className="px-4 py-3 text-sm">{job.url ? <a href={job.url} target="_blank" className="text-primary hover:underline flex items-center gap-1"><ExternalLink className="h-3 w-3" />{new URL(job.url).pathname}</a> : job.error ? <span className="flex items-center gap-1 text-red-600"><AlertCircle className="h-3 w-3" />{job.error}</span> : "-"}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{formatRelativeTime(job.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
