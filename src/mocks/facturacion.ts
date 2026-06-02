import type { FacturacionData } from "@/types/api";

export const FACTURACION_MOCK: FacturacionData = {
  kpis: [
    { label: "Facturas Hoy", value: "847", change: "+12% vs ayer", changeType: "positive", icon: "receipt-text" },
    { label: "Monto Procesado", value: "$2.4B COP", change: "+8.3% vs promedio", changeType: "positive", icon: "dollar-sign" },
    { label: "Tasa Éxito DIAN", value: "98.2%", change: "+0.4% vs semana", changeType: "positive", icon: "shield-check" },
    { label: "Tiempo Prom.", value: "1.2s", change: "-0.3s vs promedio", changeType: "positive", icon: "timer" },
  ],
  dateRange: { start: "01/01/2025", end: "31/12/2025" },
  invoices: [
    { id: "#F-20241", client: "Grupo Éxito S.A.", amount: "$4,250,000", status: "aceptada", timestamp: "14:32:01" },
    { id: "#F-20242", client: "Bancolombia S.A.", amount: "$12,800,000", status: "aceptada", timestamp: "14:28:45" },
    { id: "#F-20243", client: "EPM Medellín", amount: "$7,650,000", status: "pendiente", timestamp: "14:15:22" },
    { id: "#F-20244", client: "Avianca Holdings", amount: "$22,100,000", status: "aceptada", timestamp: "13:58:10" },
    { id: "#F-20245", client: "Nutresa S.A.", amount: "$3,420,000", status: "rechazada", timestamp: "13:41:03" },
    { id: "#F-20246", client: "Davivienda", amount: "$8,900,000", status: "aceptada", timestamp: "13:22:18" },
    { id: "#F-20247", client: "Cementos Argos", amount: "$15,300,000", status: "aceptada", timestamp: "13:05:44" },
  ],
  dianValidation: {
    invoiceId: "#F-20241",
    client: "Grupo Éxito S.A.",
    amount: "$4,250,000 COP",
    validatedAt: "14:32:01",
    responseTime: "1.2s",
    steps: [
      { label: "Formato XML válido", passed: true, time: "0.3s" },
      { label: "NIT emisor verificado", passed: true, time: "0.2s" },
      { label: "Firma digital válida", passed: true, time: "0.4s" },
      { label: "Resolución de facturación", passed: true, time: "0.1s" },
      { label: "CUFE generado correctamente", passed: true, time: "0.2s" },
    ],
    cufe: "a3f8b2c1d4e5...7k9m0n",
    log: [
      { time: "14:32", message: "Factura #F-20241 aceptada por DIAN", status: "success" },
      { time: "14:28", message: "Factura #F-20242 aceptada por DIAN", status: "success" },
      { time: "14:15", message: "Factura #F-20243 en espera — DIAN", status: "warning" },
      { time: "13:41", message: "Factura #F-20245 rechazada — NIT", status: "error" },
      { time: "13:22", message: "Factura #F-20246 aceptada por DIAN", status: "success" },
    ],
  },
};
