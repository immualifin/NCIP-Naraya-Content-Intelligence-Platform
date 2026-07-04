"use client";

import { useMemo } from "react";

interface ScoreGaugeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  label?: string;
}

export function ScoreGauge({ score, size = "md", label }: ScoreGaugeProps) {
  const color = useMemo(() => {
    if (score >= 90) return "text-green-500 stroke-green-500";
    if (score >= 70) return "text-blue-500 stroke-blue-500";
    if (score >= 50) return "text-yellow-500 stroke-yellow-500";
    return "text-red-500 stroke-red-500";
  }, [score]);

  const dimensions = { sm: 48, md: 80, lg: 120 };
  const fontSizes = { sm: "text-xs", md: "text-lg", lg: "text-2xl" };
  const strokeWidths = { sm: 6, md: 8, lg: 10 };

  const dim = dimensions[size];
  const radius = (dim - strokeWidths[size]) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative inline-flex items-center justify-center">
        <svg width={dim} height={dim} className="-rotate-90">
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidths[size]}
            className="text-muted/20"
          />
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidths[size]}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={color}
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />
        </svg>
        <span
          className={`absolute font-bold ${fontSizes[size]} ${color}`}
        >
          {score}
        </span>
      </div>
      {label && <span className="text-xs text-muted-foreground">{label}</span>}
    </div>
  );
}
