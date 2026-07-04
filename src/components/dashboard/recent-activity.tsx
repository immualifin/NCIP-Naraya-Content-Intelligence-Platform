"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { Skeleton } from "@/components/ui/skeleton";
import { formatRelativeTime } from "@/lib/format";
import { FileText, CheckCircle2, Search, ShieldCheck, Code2, TrendingUp } from "lucide-react";
import type { ActivityItem } from "@/lib/types";

const activityIcons: Record<string, React.ReactNode> = {
  article_created: <FileText className="h-4 w-4" />,
  article_published: <FileText className="h-4 w-4 text-green-500" />,
  geo_optimized: <TrendingUp className="h-4 w-4 text-blue-500" />,
  fact_check: <ShieldCheck className="h-4 w-4 text-yellow-500" />,
  keyword_discovered: <Search className="h-4 w-4 text-purple-500" />,
  schema_generated: <Code2 className="h-4 w-4 text-orange-500" />,
};

export function RecentActivity() {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.dashboard.activity(),
    queryFn: () => fetch("/api/dashboard").then((r) => r.json()),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {(data?.data?.activity || []).map((item: ActivityItem) => (
              <div key={item.id} className="flex items-start gap-3">
                <div className="rounded-full bg-muted p-1.5 mt-0.5">
                  {activityIcons[item.type] || <CheckCircle2 className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{item.description}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatRelativeTime(item.timestamp)}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
