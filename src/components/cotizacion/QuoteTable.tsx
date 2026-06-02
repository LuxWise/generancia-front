import type { QuoteLineItem } from "@/types/api";

interface QuoteTableProps {
  lineItems: QuoteLineItem[];
  total: string;
}

export function QuoteTable({ lineItems, total }: QuoteTableProps) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-md border border-border-default bg-bg-card">
      <div className="flex h-[38px] items-center px-4 border-b border-border-default">
        <span className="flex-1 font-display text-[11px] font-medium tracking-wide text-text-muted">Producto</span>
        <span className="w-20 font-display text-[11px] font-medium tracking-wide text-text-muted">Cant.</span>
        <span className="w-[110px] font-display text-[11px] font-medium tracking-wide text-text-muted">Precio Unit.</span>
        <span className="w-20 font-display text-[11px] font-medium tracking-wide text-text-muted">Desc.</span>
        <span className="w-[120px] text-right font-display text-[11px] font-medium tracking-wide text-text-muted">Subtotal</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        {lineItems.map((item, i) => (
          <div key={i} className="flex h-[42px] items-center border-b border-border-subtle px-4">
            <span className="flex-1 font-body text-[13px] text-text-primary">{item.product}</span>
            <span className="w-20 font-display text-[13px] text-text-primary">{item.quantity.toLocaleString()}</span>
            <span className="w-[110px] font-display text-[13px] text-text-primary">{item.unitPrice}</span>
            <span className={`w-20 font-display text-[13px] ${item.discountColor === "orange" ? "text-accent-orange" : "text-text-muted"}`}>
              {item.discount}
            </span>
            <span className="w-[120px] text-right font-display text-[13px] text-text-primary">{item.subtotal}</span>
          </div>
        ))}
      </div>

      <div className="flex h-[46px] items-center bg-bg-surface px-4">
        <span className="flex-1 font-display text-xs font-bold tracking-wide text-text-primary">TOTAL</span>
        <span className="w-[120px] text-right font-display text-sm font-bold text-accent-green">{total}</span>
      </div>
    </div>
  );
}
