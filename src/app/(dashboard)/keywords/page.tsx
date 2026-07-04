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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Zap, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatCompactNumber } from "@/lib/format";
import type { Keyword } from "@/lib/types/keyword";
import { queryKeys } from "@/lib/query-keys";

const intentColors: Record<string, string> = {
  informational: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  commercial: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  navigational: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  transactional: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
};

const priorityColors: Record<string, string> = {
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  low: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
};

const trendIcons: Record<string, React.ReactNode> = {
  up: <TrendingUp className="h-4 w-4 text-green-500" />,
  stable: <Minus className="h-4 w-4 text-gray-400" />,
  down: <TrendingDown className="h-4 w-4 text-red-500" />,
};

export default function KeywordsPage() {
  const [search, setSearch] = useState("");
  const [cluster, setCluster] = useState("");
  const [intent, setIntent] = useState("");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.keywords.list({ search, cluster, intent }),
    queryFn: () => fetch(`/api/keywords?search=${search}&cluster=${cluster}&intent=${intent}`).then((r) => r.json()),
  });

  return (
    <div>
      <PageHeader title="Keywords" description="Discover and manage keywords for content strategy.">
        <Button asChild>
          <Link href="/keywords/discover">
            <Zap className="h-4 w-4 mr-1" /> Discover Keywords
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Keywords</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">45</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">High Priority</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold text-red-600">18</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Avg Volume</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">{formatCompactNumber(1850)}</p></CardContent>
        </Card>
      </div>

      <FilterBar searchPlaceholder="Search keywords..." searchValue={search} onSearchChange={setSearch}>
        <Select value={cluster} onValueChange={(v) => setCluster(v || "")}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="All Clusters" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Clusters</SelectItem>
            {["Network Security","Cloud Computing","Digital Transformation","Network Infrastructure","Data Center","Cybersecurity","IoT & Edge","AI & Analytics","Managed Services","Telecommunications","Compliance"].map(c => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={intent} onValueChange={(v) => setIntent(v || "")}>
          <SelectTrigger className="w-[140px]"><SelectValue placeholder="All Intent" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Intent</SelectItem>
            <SelectItem value="informational">Informational</SelectItem>
            <SelectItem value="commercial">Commercial</SelectItem>
            <SelectItem value="navigational">Navigational</SelectItem>
            <SelectItem value="transactional">Transactional</SelectItem>
          </SelectContent>
        </Select>
      </FilterBar>

      {isLoading && <PageSkeleton />}
      {isError && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !isError && data?.data && data.data.length > 0 && (
        <div className="rounded-md border">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left px-4 py-3 text-sm font-medium">Keyword</th>
                <th className="text-left px-4 py-3 text-sm font-medium">Cluster</th>
                <th className="text-right px-4 py-3 text-sm font-medium">Volume</th>
                <th className="text-right px-4 py-3 text-sm font-medium">Difficulty</th>
                <th className="text-center px-4 py-3 text-sm font-medium">Intent</th>
                <th className="text-center px-4 py-3 text-sm font-medium">Priority</th>
                <th className="text-center px-4 py-3 text-sm font-medium">Trend</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((kw: Keyword) => (
                <tr key={kw.id} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/keywords/${kw.id}`} className="font-medium text-sm hover:text-primary">{kw.keyword}</Link>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{kw.cluster}</td>
                  <td className="px-4 py-3 text-sm text-right">{formatCompactNumber(kw.volume)}</td>
                  <td className="px-4 py-3 text-sm text-right">{kw.difficulty}</td>
                  <td className="px-4 py-3 text-center"><Badge className={intentColors[kw.intent]} variant="secondary">{kw.intent}</Badge></td>
                  <td className="px-4 py-3 text-center"><Badge className={priorityColors[kw.priority]} variant="secondary">{kw.priority}</Badge></td>
                  <td className="px-4 py-3 text-center flex justify-center">{trendIcons[kw.trend]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
