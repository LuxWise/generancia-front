"use client";

import { TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from "recharts";
import type { SeguimientoData } from "@/types/api";

interface RiskProjectionProps {
  chart: SeguimientoData["riskChart"];
}

export function RiskProjection({ chart }: RiskProjectionProps) {
  const data = chart.trend.map((v, i) => ({
    name: chart.labels[i] || "",
    trend: v,
    projection: i >= chart.trend.length - 1 ? v : undefined,
  }));

  chart.projection.forEach((v, i) => {
    data.push({
      name: "",
      trend: undefined as unknown as number,
      projection: v,
    });
  });

  return (
    <div className="flex w-[420px] shrink-0 flex-col gap-3 rounded-md border border-border-default bg-bg-card p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className="text-text-muted" />
          <span className="font-display text-xs font-semibold text-text-primary">
            Proyección de Riesgos
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-3 bg-accent-blue" />
            <span className="font-display text-[10px] text-text-muted">Tendencia</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-3 border-b border-dashed border-accent-orange" />
            <span className="font-display text-[10px] text-text-muted">Proyección</span>
          </div>
        </div>
      </div>

      <div className="flex-1 rounded border border-border-default bg-bg-base p-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 10, fill: "#556677" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: "#556677" }}
              axisLine={false}
              tickLine={false}
              width={30}
            />
            <ReferenceLine x1={8} x2={13} fill="#FF7A35" fillOpacity={0.06} />
            <Line
              type="monotone"
              dataKey="trend"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={false}
              connectNulls={false}
            />
            <Line
              type="monotone"
              dataKey="projection"
              stroke="#FF7A35"
              strokeWidth={2}
              strokeDasharray="6 3"
              dot={false}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
