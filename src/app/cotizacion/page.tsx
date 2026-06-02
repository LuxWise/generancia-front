import { Search } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { KpiStrip } from "@/components/shared/KpiStrip";
import { QuoteTable } from "@/components/cotizacion/QuoteTable";
import { AiSuggestion } from "@/components/cotizacion/AiSuggestion";
import { MarginCalculator } from "@/components/cotizacion/MarginCalculator";
import { RiskAnalysisCard } from "@/components/cotizacion/RiskAnalysisCard";
import { ClientHistoryCard } from "@/components/cotizacion/ClientHistoryCard";
import { getCotizacionData } from "@/lib/api";

export default async function CotizacionPage() {
  const data = await getCotizacionData();

  return (
    <DashboardLayout>
      <Header title="Agente de Análisis y Cotización" badge={{ label: "En línea", color: "green" }} />
      <KpiStrip items={data.kpis} />
      <div className="flex flex-1 gap-4 overflow-hidden px-6 pb-6">
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="font-body text-[15px] font-semibold text-text-primary">
              Cotización Activa
            </span>
            <div className="flex items-center gap-2 rounded border border-border-default bg-bg-input px-2.5 py-1.5">
              <Search size={14} className="text-text-muted" />
              <span className="font-body text-xs text-text-muted">Buscar producto...</span>
            </div>
          </div>
          <QuoteTable lineItems={data.lineItems} total={data.total} />
          <AiSuggestion message={data.aiSuggestion} />
        </div>
        <div className="flex w-[380px] shrink-0 flex-col gap-4 overflow-y-auto">
          <MarginCalculator margin={data.margin} />
          <RiskAnalysisCard risk={data.risk} />
          <ClientHistoryCard client={data.client} />
        </div>
      </div>
    </DashboardLayout>
  );
}
