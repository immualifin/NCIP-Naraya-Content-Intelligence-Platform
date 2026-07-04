"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { FilterBar } from "@/components/shared/filter-bar";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Lightbulb, Eye } from "lucide-react";
import { formatRelativeTime } from "@/lib/format";
import type { Topic } from "@/lib/types/topic";
import { queryKeys } from "@/lib/query-keys";

const statusColors: Record<string, string> = {
  published: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  in_progress: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  drafted: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  outlined: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  planned: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
};

export default function TopicsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.topics.list({ search, status: statusFilter }),
    queryFn: () => fetch(`/api/topics?search=${search}&status=${statusFilter}`).then((r) => r.json()),
  });

  return (
    <div>
      <PageHeader title="Topics" description="Plan and manage content topics.">
        <Button asChild><Link href="/topics/new"><Plus className="h-4 w-4 mr-1" /> New Topic</Link></Button>
      </PageHeader>

      <FilterBar searchPlaceholder="Search topics..." searchValue={search} onSearchChange={setSearch}>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v || "")}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="All Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Status</SelectItem>
            <SelectItem value="planned">Planned</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="outlined">Outlined</SelectItem>
            <SelectItem value="drafted">Drafted</SelectItem>
            <SelectItem value="published">Published</SelectItem>
          </SelectContent>
        </Select>
      </FilterBar>

      {isLoading && <PageSkeleton />}
      {isError && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !isError && data?.data && data.data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.data.map((topic: Topic) => (
            <Card key={topic.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className={statusColors[topic.status]} variant="secondary">{topic.status.replace("_", " ")}</Badge>
                  <span className="text-xs text-muted-foreground">{topic.readingTime} min read</span>
                </div>
                <Link href={`/topics/${topic.id}`} className="font-semibold hover:text-primary line-clamp-2">{topic.title}</Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between"><span>Keyword:</span><span className="font-medium text-foreground">{topic.primaryKeyword}</span></div>
                  <div className="flex justify-between"><span>Audience:</span><span>{topic.targetAudience}</span></div>
                  <div className="flex justify-between"><span>Updated:</span><span>{formatRelativeTime(topic.updatedAt)}</span></div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4" asChild>
                  <Link href={`/topics/${topic.id}`}><Eye className="h-4 w-4 mr-1" /> View</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
