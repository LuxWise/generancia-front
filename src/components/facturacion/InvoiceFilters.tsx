import { CalendarDays } from "lucide-react";

interface InvoiceFiltersProps {
  dateRange: { start: string; end: string };
}

export function InvoiceFilters({ dateRange }: InvoiceFiltersProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 rounded-md border border-border-default bg-bg-card px-3 py-1.5">
        <CalendarDays size={14} className="text-text-muted" />
        <span className="font-display text-xs text-text-secondary">
          {dateRange.start} — {dateRange.end}
        </span>
      </div>
      <div className="rounded-md bg-bg-surface px-3 py-1.5">
        <span className="font-display text-xs text-text-secondary">Estado: Todos</span>
      </div>
    </div>
  );
}
