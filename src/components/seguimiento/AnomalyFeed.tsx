import { Zap } from "lucide-react";
import type { FeedEntry } from "@/types/api";

interface AnomalyFeedProps {
  entries: FeedEntry[];
}

const SEVERITY_STYLES = {
  CRIT: { badge: "bg-accent-red text-text-on-accent", dot: "bg-accent-red" },
  WARN: { badge: "bg-accent-orange text-text-on-accent", dot: "bg-accent-orange" },
  INFO: { badge: "bg-accent-blue text-text-on-accent", dot: "bg-accent-blue" },
};

export function AnomalyFeed({ entries }: AnomalyFeedProps) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-md border border-border-default bg-bg-card">
      <div className="flex items-center justify-between border-b border-border-default px-4 py-3">
        <div className="flex items-center gap-2">
          <Zap size={14} className="text-accent-orange" />
          <span className="font-display text-xs font-semibold text-text-primary">
            Feed Anomalías n8n
          </span>
        </div>
        <span className="font-display text-[10px] text-text-muted">Últimas 24h</span>
      </div>

      <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {entries.map((entry, i) => {
          const styles = SEVERITY_STYLES[entry.severity];
          return (
            <div key={i} className="flex items-center gap-2 rounded px-2 py-1.5">
              <span className="font-display text-[10px] text-text-muted">{entry.time}</span>
              <span className={`shrink-0 rounded-sm px-1.5 py-0.5 font-display text-[9px] font-bold ${styles.badge}`}>
                {entry.severity}
              </span>
              <span className="truncate font-body text-[11px] text-text-secondary">
                {entry.message}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
