"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FileText, TrendingUp, Star, Search, ArrowUp, ArrowDown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCompactNumber } from "@/lib/format";

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: number;
  icon: React.ReactNode;
}

function StatCard({ title, value, trend, icon }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-4 md:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
            {trend !== undefined && (
              <div className={`flex items-center gap-1 mt-1 text-xs ${trend >= 0 ? "text-green-600" : "text-red-600"}`}>
                {trend >= 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                <span>{Math.abs(trend)}% vs bulan lalu</span>
              </div>
            )}
          </div>
          <div className="rounded-full bg-primary/10 p-3">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function StatsOverview() {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.dashboard.stats(),
    queryFn: () => fetch("/api/dashboard").then((r) => r.json()),
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-xl" />
        ))}
      </div>
    );
  }

  const stats = data?.data?.stats;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total Articles"
        value={stats?.totalArticles || 0}
        trend={18.5}
        icon={<FileText className="h-5 w-5 text-primary" />}
      />
      <StatCard
        title="Avg GEO Score"
        value={stats?.avgGeoScore || 0}
        trend={5.2}
        icon={<Star className="h-5 w-5 text-primary" />}
      />
      <StatCard
        title="Keywords"
        value={formatCompactNumber(stats?.totalKeywords || 0)}
        icon={<Search className="h-5 w-5 text-primary" />}
      />
      <StatCard
        title="Monthly Traffic"
        value={formatCompactNumber(stats?.totalTraffic || 0)}
        trend={18.5}
        icon={<TrendingUp className="h-5 w-5 text-primary" />}
      />
    </div>
  );
}
