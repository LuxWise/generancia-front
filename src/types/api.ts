export interface KpiItem {
  label: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: string;
}

export interface Invoice {
  id: string;
  client: string;
  amount: string;
  status: "aceptada" | "pendiente" | "rechazada";
  timestamp: string;
}

export interface ValidationStep {
  label: string;
  passed: boolean;
  time: string;
}

export interface DianValidation {
  invoiceId: string;
  client: string;
  amount: string;
  validatedAt: string;
  responseTime: string;
  steps: ValidationStep[];
  cufe: string;
  log: { time: string; message: string; status: "success" | "warning" | "error" }[];
}

export interface FacturacionData {
  kpis: KpiItem[];
  invoices: Invoice[];
  dianValidation: DianValidation;
  dateRange: { start: string; end: string };
}

export interface QuoteLineItem {
  product: string;
  quantity: number;
  unitPrice: string;
  discount: string;
  subtotal: string;
  discountColor?: "orange" | "muted";
}

export interface MarginData {
  costBase: string;
  marginBruto: { value: string; percentage: string };
  discountApplied: string;
  marginNeto: { value: string; percentage: string };
  barProportions: { cost: number; margin: number; discount: number };
}

export interface RiskAnalysis {
  level: "Bajo" | "Medio" | "Alto";
  description: string;
}

export interface ClientHistory {
  name: string;
  quotations: number;
  avgTicket: string;
  closeRate: string;
}

export interface CotizacionData {
  kpis: KpiItem[];
  lineItems: QuoteLineItem[];
  total: string;
  margin: MarginData;
  risk: RiskAnalysis;
  client: ClientHistory;
  aiSuggestion: string;
}

export interface DocumentAnomaly {
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
}

export interface ChecklistItem {
  label: string;
  status: "passed" | "failed" | "warning";
  badge: string;
}

export interface DocumentosData {
  documentName: string;
  status: string;
  currentPage: number;
  totalPages: number;
  anomalies: DocumentAnomaly[];
  checklist: ChecklistItem[];
  inlineAlerts: { type: "critical" | "warning"; message: string }[];
  precision: string;
}

export interface HeatmapCell {
  label: string;
  value: string;
  level: "low" | "medium" | "high" | "critical";
}

export interface HeatmapRow {
  label: string;
  cells: HeatmapCell[];
}

export interface FeedEntry {
  time: string;
  severity: "CRIT" | "WARN" | "INFO";
  message: string;
}

export interface IntegrationCard {
  name: string;
  status: "connected" | "degraded" | "disconnected";
  latency: string;
  lastPing: string;
}

export interface SeguimientoData {
  kpis: KpiItem[];
  heatmap: { rows: HeatmapRow[]; updatedAt: string };
  riskChart: { trend: number[]; projection: number[]; labels: string[] };
  feed: FeedEntry[];
  integrations: IntegrationCard[];
}

export interface SystemHealth {
  uptime: string;
  precision: number;
}
