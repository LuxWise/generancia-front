import type { SeguimientoData } from "@/types/api";

export const SEGUIMIENTO_MOCK: SeguimientoData = {
  kpis: [
    { label: "Uptime Sistema", value: "99.97%", change: "+0.02% vs ayer", changeType: "positive", icon: "server" },
    { label: "Tiempo Respuesta Prom.", value: "1.24s", change: "-0.3s vs promedio", changeType: "positive", icon: "timer" },
    { label: "Throughput tx/hora", value: "2,847", change: "Pico: 3,201 a las 14:00", changeType: "neutral", icon: "trending-up" },
    { label: "Tasa Error Global", value: "0.12%", change: "Meta: <0.5%", changeType: "positive", icon: "shield" },
  ],
  heatmap: {
    updatedAt: "12s",
    rows: [
      {
        label: "Facturación",
        cells: [
          { label: "DIAN Validación", value: "12ms", level: "low" },
          { label: "XML Parser", value: "45ms", level: "low" },
          { label: "Firma Digital", value: "340ms", level: "medium" },
          { label: "NIT Lookup", value: "28ms", level: "low" },
        ],
      },
      {
        label: "Bot Upload",
        cells: [
          { label: "Bot Upload", value: "1.2s", level: "high" },
          { label: "OCR Process", value: "890ms", level: "medium" },
          { label: "Cotizaciones", value: "56ms", level: "low" },
          { label: "CRM Sync", value: "120ms", level: "low" },
        ],
      },
      {
        label: "Notificaciones",
        cells: [
          { label: "Email Push", value: "18ms", level: "low" },
          { label: "SMS Broker", value: "2.1s", level: "critical" },
          { label: "Webhook", value: "210ms", level: "medium" },
          { label: "Firebase", value: "45ms", level: "low" },
        ],
      },
    ],
  },
  riskChart: {
    trend: [20, 35, 28, 45, 38, 55, 42, 60, 52, 65],
    projection: [65, 72, 78, 85],
    labels: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00"],
  },
  feed: [
    { time: "14:32", severity: "CRIT", message: "Timeout en nodo DIAN.Validator — 99s exceeded" },
    { time: "14:28", severity: "WARN", message: "Retry #3 en nodo PaymentProcess — rate limit" },
    { time: "14:15", severity: "INFO", message: "AutoScale activado — +2 instancias" },
    { time: "13:58", severity: "WARN", message: "Workflow CRM_Sync degradado — API lenta" },
    { time: "13:41", severity: "CRIT", message: "Error ejecución nodo Contract_Sync — ECONNREFUSED" },
  ],
  integrations: [
    { name: "DIAN", status: "connected", latency: "45ms", lastPing: "12s" },
    { name: "Sistema Contable", status: "connected", latency: "120ms", lastPing: "5s" },
    { name: "CRM", status: "degraded", latency: "890ms", lastPing: "32s" },
  ],
};
