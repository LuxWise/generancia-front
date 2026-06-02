export async function getFacturacionData() {
  const { FACTURACION_MOCK } = await import("@/mocks/facturacion");
  return FACTURACION_MOCK;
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
