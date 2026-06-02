import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { KpiStrip } from "@/components/shared/KpiStrip";
import { HeatmapGrid } from "@/components/seguimiento/HeatmapGrid";
import { RiskProjection } from "@/components/seguimiento/RiskProjection";
import { AnomalyFeed } from "@/components/seguimiento/AnomalyFeed";
import { IntegrationStatus } from "@/components/seguimiento/IntegrationStatus";
import { getSeguimientoData } from "@/lib/api";

export default async function SeguimientoPage() {
  const data = await getSeguimientoData();

  return (
    <DashboardLayout>
      <Header title="Agente de Seguimiento y Alertas" badge={{ label: "LIVE", color: "green" }} />
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
        <KpiStrip items={data.kpis} />

        <div className="flex gap-4">
          <HeatmapGrid rows={data.heatmap.rows} updatedAt={data.heatmap.updatedAt} />
          <RiskProjection chart={data.riskChart} />
        </div>

        <div className="flex gap-4" style={{ height: 220 }}>
          <AnomalyFeed entries={data.feed} />
          <IntegrationStatus integrations={data.integrations} />
        </div>
      </div>
    </DashboardLayout>
  );
}
