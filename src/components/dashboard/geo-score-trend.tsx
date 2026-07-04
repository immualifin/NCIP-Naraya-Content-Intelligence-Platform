"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp } from "lucide-react";

export function GeoScoreTrend() {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.analytics.overview(),
    queryFn: () => fetch("/api/analytics").then((r) => r.json()),
  });

  const overview = data?.data?.overview;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">GEO Score Trend</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-32 w-full" />
        ) : (
          <div className="flex flex-col items-center justify-center py-4">
            <TrendingUp className="h-12 w-12 text-green-500 mb-2" />
            <p className="text-3xl font-bold">{overview?.avgGeoScore || 0}</p>
            <p className="text-sm text-muted-foreground">Average GEO Score</p>
            <p className="text-xs text-green-600 mt-1">
              +{overview?.geoScoreTrend || 0}% improvement
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
