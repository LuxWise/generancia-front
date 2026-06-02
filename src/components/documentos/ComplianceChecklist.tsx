import { Check, X, TriangleAlert, ListChecks } from "lucide-react";
import type { ChecklistItem } from "@/types/api";

interface ComplianceChecklistProps {
  items: ChecklistItem[];
}

const STATUS_CONFIG = {
  passed: { Icon: Check, iconColor: "text-accent-green", badgeBg: "bg-accent-green/15", badgeText: "text-accent-green" },
  failed: { Icon: X, iconColor: "text-accent-red", badgeBg: "bg-accent-red/15", badgeText: "text-accent-red" },
  warning: { Icon: TriangleAlert, iconColor: "text-accent-orange", badgeBg: "bg-accent-orange/15", badgeText: "text-accent-orange" },
};

export function ComplianceChecklist({ items }: ComplianceChecklistProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-border-default px-5 py-4">
      <div className="flex items-center gap-2">
        <ListChecks size={16} className="text-text-secondary" />
        <span className="font-body text-[13px] font-semibold text-text-primary">
          Checklist de Requisitos
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {items.map((item, i) => {
          const config = STATUS_CONFIG[item.status];
          const { Icon } = config;
          return (
            <div
              key={i}
              className="flex items-center gap-2.5 rounded bg-bg-card px-2.5 py-2"
            >
              <Icon size={14} className={config.iconColor} />
              <span className="flex-1 font-body text-xs text-text-primary">{item.label}</span>
              <span className={`rounded-sm px-1.5 py-0.5 font-display text-[10px] font-semibold ${config.badgeBg} ${config.badgeText}`}>
                {item.badge}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
