import {
  ReceiptText, DollarSign, ShieldCheck, Timer, Server,
  TrendingUp, Shield, Calculator, Target, BarChart3,
} from "lucide-react";
import type { KpiItem } from "@/types/api";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "receipt-text": ReceiptText,
  "dollar-sign": DollarSign,
  "shield-check": ShieldCheck,
  timer: Timer,
  server: Server,
  "trending-up": TrendingUp,
  shield: Shield,
  calculator: Calculator,
  target: Target,
  "bar-chart-3": BarChart3,
};

interface KpiCardProps {
  kpi: KpiItem;
}

export function KpiCard({ kpi }: KpiCardProps) {
  const Icon = ICON_MAP[kpi.icon] ?? BarChart3;

  const changeColor =
    kpi.changeType === "positive"
      ? "text-accent-green"
      : kpi.changeType === "negative"
        ? "text-accent-red"
        : "text-text-muted";

  const valueColor = kpi.changeType === "positive" ? "text-accent-green" : "text-text-primary";

  return (
    <div className="flex flex-1 flex-col gap-1.5 rounded-md border border-border-default bg-bg-card p-4">
      <div className="flex items-center gap-1.5">
        <Icon size={14} className="text-text-muted" />
        <span className="font-body text-[11px] font-medium text-text-secondary">{kpi.label}</span>
      </div>
      <span className={`font-display text-[28px] font-bold ${valueColor}`}>{kpi.value}</span>
      {kpi.change && (
        <span className={`font-body text-[10px] ${changeColor}`}>{kpi.change}</span>
      )}
    </div>
  );
}
