import type { IntegrationCard } from "@/types/api";

interface IntegrationStatusProps {
  integrations: IntegrationCard[];
}

const STATUS_CONFIG = {
  connected: { dot: "bg-accent-green", badge: "bg-accent-green/15 text-accent-green", label: "CONECTADO" },
  degraded: { dot: "bg-accent-orange", badge: "bg-accent-orange/15 text-accent-orange", label: "DEGRADADO" },
  disconnected: { dot: "bg-accent-red", badge: "bg-accent-red/15 text-accent-red", label: "DESCONECTADO" },
};

export function IntegrationStatus({ integrations }: IntegrationStatusProps) {
  return (
    <div className="flex w-[360px] shrink-0 flex-col gap-3 rounded-md bg-bg-card p-4">
      <span className="font-display text-[13px] font-semibold tracking-wide text-text-secondary">
        Estado de Integraciones
      </span>

      {integrations.map((integration) => {
        const config = STATUS_CONFIG[integration.status];
        return (
          <div
            key={integration.name}
            className="flex flex-col gap-2 rounded bg-bg-surface p-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${config.dot}`} />
                <span className="font-display text-[13px] font-semibold text-text-primary">
                  {integration.name}
                </span>
              </div>
              <span className={`rounded px-2 py-0.5 font-display text-[10px] font-semibold ${config.badge}`}>
                {config.label}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-[11px] text-text-muted">
                Latencia: {integration.latency}
              </span>
              <span className="font-body text-[11px] text-text-muted">
                Último ping: {integration.lastPing}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
