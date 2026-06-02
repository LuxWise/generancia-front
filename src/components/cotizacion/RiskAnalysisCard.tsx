import type { RiskAnalysis } from "@/types/api";

interface RiskAnalysisCardProps {
  risk: RiskAnalysis;
}

const LEVEL_STYLES = {
  Bajo: "bg-accent-green/15 text-accent-green",
  Medio: "bg-accent-orange/15 text-accent-orange",
  Alto: "bg-accent-red/15 text-accent-red",
};

export function RiskAnalysisCard({ risk }: RiskAnalysisCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-md border border-border-default bg-bg-card p-4">
      <span className="font-body text-sm font-semibold text-text-primary">Análisis de Riesgo</span>
      <div className="flex items-center justify-between">
        <span className="font-body text-xs text-text-secondary">Nivel de riesgo</span>
        <span className={`rounded-full px-3 py-1 font-display text-[11px] font-semibold ${LEVEL_STYLES[risk.level]}`}>
          {risk.level}
        </span>
      </div>
      <p className="font-body text-xs leading-relaxed text-text-muted">{risk.description}</p>
    </div>
  );
}
