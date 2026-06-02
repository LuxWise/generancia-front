import { Building2 } from "lucide-react";
import type { ClientHistory } from "@/types/api";

interface ClientHistoryCardProps {
  client: ClientHistory;
}

export function ClientHistoryCard({ client }: ClientHistoryCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-md border border-border-default bg-bg-card p-4">
      <div className="flex items-center gap-2">
        <Building2 size={16} className="text-accent-blue" />
        <span className="font-body text-[13px] font-semibold text-text-primary">Historial Cliente</span>
      </div>
      <span className="font-body text-sm font-bold text-text-primary">{client.name}</span>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-body text-xs text-text-secondary">Cotizaciones previas</span>
          <span className="font-display text-xs font-semibold text-text-primary">{client.quotations}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-body text-xs text-text-secondary">Ticket promedio</span>
          <span className="font-display text-xs font-semibold text-text-primary">{client.avgTicket}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-body text-xs text-text-secondary">Tasa de cierre</span>
          <span className="font-display text-xs font-semibold text-accent-green">{client.closeRate}</span>
        </div>
      </div>
    </div>
  );
}
