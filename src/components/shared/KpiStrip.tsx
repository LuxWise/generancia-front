import { KpiCard } from "./KpiCard";
import type { KpiItem } from "@/types/api";

interface KpiStripProps {
  items: KpiItem[];
}

export function KpiStrip({ items }: KpiStripProps) {
  return (
    <div className="flex gap-4 px-6 py-4">
      {items.map((kpi) => (
        <KpiCard key={kpi.label} kpi={kpi} />
      ))}
    </div>
  );
}
