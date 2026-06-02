import { NextResponse } from "next/server";

const FACTURACION_API_URL = "https://n8n.lux-wise.com/webhook/facturacion";

export async function GET() {
  const res = await fetch(FACTURACION_API_URL, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    next: { revalidate: 30 },
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
