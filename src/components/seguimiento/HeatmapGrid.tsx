import { Grid3X3 } from "lucide-react";
import type { HeatmapRow } from "@/types/api";

interface HeatmapGridProps {
  rows: HeatmapRow[];
  updatedAt: string;
}

const LEVEL_COLORS = {
  low: "bg-accent-green/20 text-accent-green",
  medium: "bg-accent-orange/20 text-accent-orange",
  high: "bg-accent-red/30 text-accent-red",
  critical: "bg-accent-red/50 text-accent-red",
};

export function HeatmapGrid({ rows, updatedAt }: HeatmapGridProps) {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-md border border-border-default bg-bg-card p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Grid3X3 size={14} className="text-text-muted" />
          <span className="font-display text-xs font-semibold text-text-primary">
            Mapa de Calor — Cuellos de Botella
          </span>
        </div>
        <span className="font-display text-[10px] text-text-muted">
          Actualizado: {updatedAt}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        {rows.map((row, ri) => (
          <div key={ri} className="flex flex-1 gap-1.5">
            {row.cells.map((cell, ci) => (
              <div
                key={ci}
                className={`flex flex-1 flex-col items-center justify-center gap-1 rounded ${LEVEL_COLORS[cell.level]}`}
              >
                <span className="font-display text-[10px] opacity-70">{cell.label}</span>
                <span className="font-display text-sm font-bold">{cell.value}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
