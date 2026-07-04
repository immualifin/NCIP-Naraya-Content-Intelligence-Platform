"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatsOverview } from "@/components/dashboard/stats-overview";
import { PipelineStatus } from "@/components/dashboard/pipeline-status";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { GeoScoreTrend } from "@/components/dashboard/geo-score-trend";
import { WelcomeBanner } from "@/components/dashboard/welcome-banner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { FileText, ArrowRight, Star } from "lucide-react";
import { formatCompactNumber, formatDate } from "@/lib/format";
import type { Article } from "@/lib/types";
import { ARTICLE_STATUS_LABELS, ARTICLE_STATUS_COLORS } from "@/lib/constants";

function RecentArticles() {
  const { data, isLoading } = useQuery({
    queryKey: ["articles", "recent"],
    queryFn: () => fetch("/api/articles?pageSize=5").then((r) => r.json()),
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Recent Articles</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/articles">
            View all <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {(data?.data || []).slice(0, 5).map((article: Article) => (
              <div key={article.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <Link
                      href={`/articles/${article.id}`}
                      className="text-sm font-medium hover:text-primary truncate block"
                    >
                      {article.title}
                    </Link>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge
                        variant="secondary"
                        className={`text-[10px] px-1.5 py-0 ${ARTICLE_STATUS_COLORS[article.status]}`}
                      >
                        {ARTICLE_STATUS_LABELS[article.status]}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {article.geoScore}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 ml-2">
                  {formatDate(article.updatedAt)}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function QuickStats() {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.dashboard.stats(),
    queryFn: () => fetch("/api/dashboard").then((r) => r.json()),
  });

  const stats = data?.data?.stats;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Quick Stats</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Published</span>
              <span className="text-sm font-medium text-green-600">{stats?.publishedArticles || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">In Review</span>
              <span className="text-sm font-medium text-yellow-600">{stats?.reviewArticles || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Drafts</span>
              <span className="text-sm font-medium text-gray-600">{stats?.draftArticles || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">This Month</span>
              <span className="text-sm font-medium text-blue-600">{stats?.articlesThisMonth || 0}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description="Overview performa content platform Anda." />
      <WelcomeBanner />
      <StatsOverview />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <PipelineStatus />
          <RecentArticles />
        </div>
        <div className="space-y-6">
          <GeoScoreTrend />
          <QuickStats />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
