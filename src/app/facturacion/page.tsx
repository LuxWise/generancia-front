import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { KpiStrip } from "@/components/shared/KpiStrip";
import { InvoiceFilters } from "@/components/facturacion/InvoiceFilters";
import { InvoiceTable } from "@/components/facturacion/InvoiceTable";
import { DianValidationPanel } from "@/components/facturacion/DianValidationPanel";
import { getFacturacionData } from "@/lib/api";

export default async function FacturacionPage() {
  const data = await getFacturacionData();

  return (
    <DashboardLayout>
      <Header title="Agente de Facturación Automática" />
      <KpiStrip items={data.kpis} />
      <div className="flex flex-1 gap-4 overflow-hidden px-6 pb-6">
        <div className="flex flex-1 flex-col gap-3">
          <InvoiceFilters dateRange={data.dateRange} />
          <InvoiceTable invoices={data.invoices} />
        </div>
        <DianValidationPanel validation={data.dianValidation} />
      </div>
    </DashboardLayout>
  );
}
