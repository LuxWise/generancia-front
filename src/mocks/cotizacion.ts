import type { CotizacionData } from "@/types/api";

export const COTIZACION_MOCK: CotizacionData = {
  kpis: [
    { label: "Cotizaciones Hoy", value: "34", change: "+5 vs ayer", changeType: "positive", icon: "calculator" },
    { label: "Valor Total", value: "$890M COP", change: "+12% vs semana", changeType: "positive", icon: "dollar-sign" },
    { label: "Tasa Conversión", value: "67.3%", change: "+2.1% vs mes", changeType: "positive", icon: "target" },
    { label: "Margen Promedio", value: "23.4%", change: "-1.2% vs meta", changeType: "negative", icon: "bar-chart-3" },
  ],
  lineItems: [
    { product: "Tickets Evento Premium", quantity: 500, unitPrice: "$45.000", discount: "10%", subtotal: "$20.250.000", discountColor: "orange" },
    { product: "Servicio VIP Backstage", quantity: 120, unitPrice: "$180.000", discount: "5%", subtotal: "$20.520.000", discountColor: "orange" },
    { product: "Paquete Corporativo Gold", quantity: 50, unitPrice: "$350.000", discount: "12%", subtotal: "$15.400.000", discountColor: "orange" },
    { product: "Boletas General", quantity: 2000, unitPrice: "$25.000", discount: "0%", subtotal: "$50.000.000", discountColor: "muted" },
    { product: "Catering Evento Premium", quantity: 30, unitPrice: "$420.000", discount: "8%", subtotal: "$11.592.000", discountColor: "orange" },
  ],
  total: "$117.762.000",
  margin: {
    costBase: "$580M",
    marginBruto: { value: "$310M", percentage: "34.8%" },
    discountApplied: "-$42M",
    marginNeto: { value: "$268M", percentage: "30.1%" },
    barProportions: { cost: 65, margin: 30, discount: 5 },
  },
  risk: {
    level: "Bajo",
    description: "Cliente con historial de pagos estable y alta tasa de conversión. Riesgo crediticio mínimo.",
  },
  client: {
    name: "Grupo Éxito S.A.",
    quotations: 12,
    avgTicket: "$650M",
    closeRate: "78%",
  },
  aiSuggestion: "Sugerencia IA: Ofrecer descuento del 15% en paquete corporativo aumentaría probabilidad de cierre en 34%",
};
