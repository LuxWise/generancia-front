import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { DocumentViewer } from "@/components/documentos/DocumentViewer";
import { AnomalyPanel } from "@/components/documentos/AnomalyPanel";
import { ComplianceChecklist } from "@/components/documentos/ComplianceChecklist";
import { DocumentActions } from "@/components/documentos/DocumentActions";
import { getDocumentosData } from "@/lib/api";

export default async function DocumentosPage() {
  const data = await getDocumentosData();

  return (
    <DashboardLayout>
      <Header title="Agente de Validación de Documentos" badge={{ label: "Revisando", color: "orange" }} />
      <div className="flex flex-1 overflow-hidden">
        <DocumentViewer
          documentName={data.documentName}
          status={data.status}
          currentPage={data.currentPage}
          totalPages={data.totalPages}
          inlineAlerts={data.inlineAlerts}
        />
        <div className="flex flex-1 flex-col overflow-y-auto border-l border-border-default bg-bg-surface">
          <AnomalyPanel anomalies={data.anomalies} />
          <ComplianceChecklist items={data.checklist} />
          <DocumentActions />
        </div>
      </div>
    </DashboardLayout>
  );
}
