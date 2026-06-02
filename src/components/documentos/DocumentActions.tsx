"use client";

import { CircleCheck, CircleX, CircleArrowUp } from "lucide-react";

export function DocumentActions() {
  return (
    <div className="flex flex-1 flex-col justify-end gap-2.5 px-5 py-4">
      <button className="flex h-10 items-center justify-center gap-2 rounded-md bg-accent-green text-text-on-accent transition-opacity hover:opacity-90">
        <CircleCheck size={16} />
        <span className="font-body text-[13px] font-semibold">Aprobar Documento</span>
      </button>
      <button className="flex h-10 items-center justify-center gap-2 rounded-md border border-accent-red bg-accent-red/15 text-accent-red transition-opacity hover:opacity-90">
        <CircleX size={16} />
        <span className="font-body text-[13px] font-semibold">Rechazar con Motivo</span>
      </button>
      <button className="flex h-10 items-center justify-center gap-2 rounded-md border border-border-default bg-bg-card text-text-secondary transition-colors hover:bg-bg-surface">
        <CircleArrowUp size={16} />
        <span className="font-body text-[13px] font-medium">Escalar a Supervisor</span>
      </button>
    </div>
  );
}
