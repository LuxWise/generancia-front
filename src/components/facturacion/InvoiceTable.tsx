import type { Invoice } from "@/types/api";

interface InvoiceTableProps {
  invoices: Invoice[];
}

const STATUS_STYLES = {
  aceptada: { bg: "bg-[#0A2E1A]", text: "text-accent-green", label: "Aceptada" },
  pendiente: { bg: "bg-[#2A1A0A]", text: "text-accent-orange", label: "Pendiente" },
  rechazada: { bg: "bg-[#2A0A14]", text: "text-accent-red", label: "Rechazada" },
};

export function InvoiceTable({ invoices }: InvoiceTableProps) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-md border border-border-default bg-bg-card">
      <div className="flex h-10 items-center px-4 bg-bg-surface">
        <span className="w-[100px] font-display text-[11px] font-semibold text-text-secondary">ID</span>
        <span className="flex-1 font-display text-[11px] font-semibold text-text-secondary">Cliente</span>
        <span className="w-[140px] font-display text-[11px] font-semibold text-text-secondary">Monto (COP)</span>
        <span className="w-[110px] font-display text-[11px] font-semibold text-text-secondary">Estado DIAN</span>
        <span className="w-[120px] font-display text-[11px] font-semibold text-text-secondary">Timestamp</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        {invoices.map((inv) => {
          const status = STATUS_STYLES[inv.status];
          return (
            <div
              key={inv.id}
              className="flex h-[42px] items-center border-b border-border-subtle px-4"
            >
              <span className="w-[100px] font-display text-xs text-text-primary">{inv.id}</span>
              <span className="flex-1 font-body text-xs text-text-primary">{inv.client}</span>
              <span className="w-[140px] font-display text-xs text-text-primary">{inv.amount}</span>
              <div className="w-[110px]">
                <span className={`inline-flex items-center justify-center rounded-sm px-2 py-0.5 font-display text-[11px] ${status.bg} ${status.text}`}>
                  {status.label}
                </span>
              </div>
              <span className="w-[120px] font-display text-xs text-text-muted">{inv.timestamp}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
