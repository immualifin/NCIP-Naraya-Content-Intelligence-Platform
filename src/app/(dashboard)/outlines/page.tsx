"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, ListTree, Eye, FileText } from "lucide-react";
import { formatRelativeTime } from "@/lib/format";
import type { Outline } from "@/lib/types/outline";
import { queryKeys } from "@/lib/query-keys";

const statusColors: Record<string, string> = {
  in_use: "bg-green-100 text-green-700",
  approved: "bg-blue-100 text-blue-700",
  draft: "bg-gray-100 text-gray-700",
};

export default function OutlinesPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.outlines.lists(),
    queryFn: () => fetch("/api/outlines").then((r) => r.json()),
  });

  return (
    <div>
      <PageHeader title="Outlines" description="Generate and manage article outlines.">
        <Button asChild><Link href="/outlines/new"><Plus className="h-4 w-4 mr-1" /> Generate Outline</Link></Button>
      </PageHeader>

      {isLoading && <PageSkeleton />}
      {isError && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !isError && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(data?.data || []).map((outline: Outline) => (
            <Card key={outline.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge className={statusColors[outline.status]} variant="secondary">{outline.status.replace("_", " ")}</Badge>
                  <span className="text-xs text-muted-foreground">{outline.sections.length} sections</span>
                </div>
                <Link href={`/outlines/${outline.id}`} className="font-semibold hover:text-primary line-clamp-2">{outline.title}</Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 text-sm text-muted-foreground mb-4">
                  {outline.sections.slice(0, 3).map(s => (
                    <div key={s.id} className="flex items-center gap-2">
                      <ListTree className="h-3 w-3 shrink-0" />
                      <span className="truncate">{s.title}</span>
                    </div>
                  ))}
                  {outline.sections.length > 3 && <p className="text-xs">+{outline.sections.length - 3} more sections</p>}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <Link href={`/outlines/${outline.id}`}><Eye className="h-4 w-4 mr-1" /> View</Link>
                  </Button>
                  {outline.status !== "draft" && (
                    <Button variant="outline" size="sm" className="flex-1" asChild>
                      <Link href={`/outlines/${outline.id}/edit`}><FileText className="h-4 w-4 mr-1" /> Edit</Link>
                    </Button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-3">{formatRelativeTime(outline.createdAt)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
