import type { MarginData } from "@/types/api";

interface MarginCalculatorProps {
  margin: MarginData;
}

export function MarginCalculator({ margin }: MarginCalculatorProps) {
  return (
    <div className="flex flex-col gap-4 rounded-md border border-border-default bg-bg-card p-4">
      <span className="font-body text-sm font-semibold text-text-primary">Calculadora de Margen</span>

      <div className="flex h-5 w-full overflow-hidden rounded">
        <div className="bg-bg-surface-hover" style={{ width: `${margin.barProportions.cost}%` }} />
        <div className="bg-accent-green" style={{ width: `${margin.barProportions.margin}%` }} />
        <div className="bg-accent-orange" style={{ width: `${margin.barProportions.discount}%` }} />
      </div>

      <div className="flex gap-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-bg-surface-hover" />
          <span className="font-body text-[11px] text-text-muted">Costo</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-accent-green" />
          <span className="font-body text-[11px] text-text-muted">Margen</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-accent-orange" />
          <span className="font-body text-[11px] text-text-muted">Descuento</span>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="font-body text-xs text-text-secondary">Costo Base</span>
          <span className="font-display text-[13px] font-semibold text-text-primary">{margin.costBase}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-body text-xs text-text-secondary">Margen Bruto</span>
          <div className="flex items-center gap-2">
            <span className="font-display text-[13px] font-semibold text-text-primary">{margin.marginBruto.value}</span>
            <span className="rounded-full bg-accent-green/15 px-2 py-0.5 font-display text-[10px] font-semibold text-accent-green">
              {margin.marginBruto.percentage}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-body text-xs text-text-secondary">Descuento Aplicado</span>
          <span className="font-display text-[13px] font-semibold text-accent-orange">{margin.discountApplied}</span>
        </div>
        <div className="h-px bg-border-default" />
        <div className="flex items-center justify-between">
          <span className="font-body text-[13px] font-semibold text-text-primary">Margen Neto</span>
          <div className="flex items-center gap-2">
            <span className="font-display text-[13px] font-semibold text-accent-green">{margin.marginNeto.value}</span>
            <span className="rounded-full bg-accent-green/15 px-2 py-0.5 font-display text-[10px] font-semibold text-accent-green">
              {margin.marginNeto.percentage}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
