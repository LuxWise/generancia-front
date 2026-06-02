import { ScanSearch } from "lucide-react";
import type { DocumentAnomaly } from "@/types/api";

interface AnomalyPanelProps {
  anomalies: DocumentAnomaly[];
}

const SEVERITY_STYLES = {
  critical: { border: "border-accent-red/25", bg: "bg-bg-card", badge: "bg-accent-red text-text-on-accent" },
  warning: { border: "border-accent-orange/25", bg: "bg-bg-card", badge: "bg-accent-orange text-text-on-accent" },
  info: { border: "border-accent-blue/25", bg: "bg-bg-card", badge: "bg-accent-blue text-text-on-accent" },
};

const SEVERITY_LABELS = { critical: "CRIT", warning: "WARN", info: "INFO" };

export function AnomalyPanel({ anomalies }: AnomalyPanelProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-border-default px-5 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ScanSearch size={16} className="text-accent-orange" />
          <span className="font-body text-[13px] font-semibold text-text-primary">
            Anomalías Detectadas
          </span>
        </div>
        <span className="rounded-full bg-accent-red px-2 py-0.5 font-display text-[11px] font-bold text-text-on-accent">
          {anomalies.length}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {anomalies.map((anomaly, i) => {
          const styles = SEVERITY_STYLES[anomaly.severity];
          return (
            <div
              key={i}
              className={`flex gap-3 rounded border p-3 ${styles.border} ${styles.bg}`}
            >
              <span className={`shrink-0 rounded-sm px-1.5 py-0.5 font-display text-[10px] font-bold ${styles.badge}`}>
                {SEVERITY_LABELS[anomaly.severity]}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-body text-xs font-medium text-text-primary">
                  {anomaly.title}
                </span>
                <span className="font-body text-[11px] text-text-muted">
                  {anomaly.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
