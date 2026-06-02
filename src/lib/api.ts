export async function getFacturacionData() {
  const res = await fetch("https://n8n.lux-wise.com/webhook/facturacion", {
    next: { revalidate: 30 },
  });
  return res.json();
}

export async function getCotizacionData() {
  const { COTIZACION_MOCK } = await import("@/mocks/cotizacion");
  return COTIZACION_MOCK;
}

export async function getDocumentosData() {
  const { DOCUMENTOS_MOCK } = await import("@/mocks/documentos");
  return DOCUMENTOS_MOCK;
}

export async function getSeguimientoData() {
  const { SEGUIMIENTO_MOCK } = await import("@/mocks/seguimiento");
  return SEGUIMIENTO_MOCK;
}
