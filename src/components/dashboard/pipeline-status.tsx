"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { PipelineStage } from "@/lib/types";
import Link from "next/link";

const PIPELINE_ROUTES: Record<string, string> = {
  kb: "/knowledge-base",
  keywords: "/keywords",
  topics: "/topics",
  outlines: "/outlines",
  articles: "/articles",
  geo: "/geo",
  factcheck: "/fact-checker",
  seo: "/seo",
  links: "/internal-links",
  schema: "/schema",
  images: "/images",
  publish: "/publishing",
};

function PipelineNode({ stage, isLast }: { stage: PipelineStage; isLast: boolean }) {
  return (
    <div className="flex items-center">
      <Link
        href={PIPELINE_ROUTES[stage.id] || "#"}
        className="flex flex-col items-center group"
      >
        <div
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors",
            stage.status === "completed" && "bg-green-100 border-green-500 text-green-700 dark:bg-green-900/30 dark:border-green-400 dark:text-green-400",
            stage.status === "active" && "bg-blue-100 border-blue-500 text-blue-700 dark:bg-blue-900/30 dark:border-blue-400 dark:text-blue-400",
            stage.status === "pending" && "bg-gray-100 border-gray-300 text-gray-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-400",
            stage.status === "error" && "bg-red-100 border-red-500 text-red-700 dark:bg-red-900/30 dark:border-red-400 dark:text-red-400",
            "group-hover:scale-110 transition-transform"
          )}
        >
          {stage.count}
        </div>
        <span className="text-[10px] mt-1 text-center text-muted-foreground max-w-[60px] truncate">
          {stage.name}
        </span>
      </Link>
      {!isLast && <div className="w-6 h-0.5 bg-border mx-0.5 mt-[-16px]" />}
    </div>
  );
}

export function PipelineStatus() {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.dashboard.pipeline(),
    queryFn: () => fetch("/api/dashboard").then((r) => r.json()),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">AI Pipeline</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-20 w-full" />
        ) : (
          <div className="flex items-center overflow-x-auto py-2">
            {(data?.data?.pipeline || []).map((stage: PipelineStage, i: number, arr: PipelineStage[]) => (
              <PipelineNode key={stage.id} stage={stage} isLast={i === arr.length - 1} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
