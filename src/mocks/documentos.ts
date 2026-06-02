import type { DocumentosData } from "@/types/api";

export const DOCUMENTOS_MOCK: DocumentosData = {
  documentName: "DOC-2024-0892.pdf",
  status: "En Revisión",
  currentPage: 1,
  totalPages: 4,
  precision: "87.3%",
  anomalies: [
    { severity: "critical", title: "NIT del emisor no coincide con RUT", description: "Campo NIT presenta inconsistencia con registro DIAN" },
    { severity: "critical", title: "Firma digital inválida o expirada", description: "Certificado digital venció hace 15 días" },
    { severity: "warning", title: "Fecha de vencimiento próxima a expirar", description: "Documento vence en 3 días hábiles" },
    { severity: "info", title: "Formato de teléfono no estándar", description: "Número sin código de área internacional" },
  ],
  checklist: [
    { label: "Razón social válida", status: "passed", badge: "Válido" },
    { label: "RUT vigente adjunto", status: "passed", badge: "Válido" },
    { label: "NIT emisor verificado", status: "failed", badge: "Falso" },
    { label: "Firma digital válida", status: "warning", badge: "Revisión" },
    { label: "Cámara de Comercio actualizada", status: "passed", badge: "Válido" },
    { label: "Póliza de cumplimiento vigente", status: "passed", badge: "Válido" },
  ],
  inlineAlerts: [
    { type: "critical", message: "NIT inconsistente — Campo marcado por IA" },
    { type: "warning", message: "Fecha vencimiento próxima — Verificar vigencia" },
  ],
};
