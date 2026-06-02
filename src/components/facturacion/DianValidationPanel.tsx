import { CircleCheck } from "lucide-react";
import { ProgressBar } from "@/components/shared/ProgressBar";
import type { DianValidation } from "@/types/api";

interface DianValidationPanelProps {
  validation: DianValidation;
}

const LOG_COLORS = {
  success: "text-accent-green",
  warning: "text-accent-orange",
  error: "text-accent-red",
};

export function DianValidationPanel({ validation }: DianValidationPanelProps) {
  const passedCount = validation.steps.filter((s) => s.passed).length;

  return (
    <div className="flex w-[394px] shrink-0 flex-col gap-4 rounded-md border border-border-default bg-bg-card p-4">
      <span className="font-display text-[13px] font-semibold text-text-primary">
        Validación DIAN
      </span>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent-green" />
          <span className="font-display text-xs font-semibold text-text-primary">
            {validation.invoiceId} — {validation.client}
          </span>
        </div>
        <span className="font-display text-lg font-semibold text-accent-green">
          {validation.amount}
        </span>
        <span className="font-body text-[11px] text-text-muted">
          Validada: {validation.validatedAt} · Tiempo: {validation.responseTime}
        </span>
      </div>

      <div className="h-px bg-border-subtle" />

      <div className="flex flex-col gap-2">
        <span className="font-display text-xs font-semibold tracking-wide text-text-secondary">
          Pasos de Validación
        </span>
        {validation.steps.map((step, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <CircleCheck size={16} className={step.passed ? "text-accent-green" : "text-text-muted"} />
            <span className="flex-1 font-body text-xs text-text-primary">{step.label}</span>
            <span className="font-display text-[11px] text-text-muted">{step.time}</span>
          </div>
        ))}
      </div>

      <div className="h-px bg-border-subtle" />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-display text-xs font-semibold text-text-secondary">Progreso General</span>
          <span className="font-display text-[11px] text-accent-green">
            {passedCount}/{validation.steps.length} completados
          </span>
        </div>
        <ProgressBar value={passedCount} max={validation.steps.length} color="green" />
      </div>

      <div className="h-px bg-border-subtle" />

      <div className="flex flex-col gap-2">
        <span className="font-display text-xs font-semibold tracking-wide text-text-secondary">CUFE</span>
        <div className="rounded bg-bg-surface px-3 py-2.5">
          <span className="font-display text-[11px] text-text-muted">{validation.cufe}</span>
        </div>
      </div>

      <div className="h-px bg-border-subtle" />

      <div className="flex flex-col gap-1.5">
        <span className="font-display text-xs font-semibold tracking-wide text-text-secondary">
          Log Reciente
        </span>
        {validation.log.map((entry, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="font-display text-[10px] text-text-muted">{entry.time}</span>
            <span className={`font-body text-[11px] ${LOG_COLORS[entry.status]}`}>
              {entry.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
