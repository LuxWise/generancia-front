import { NextResponse } from "next/server";
import { FACTURACION_MOCK } from "@/mocks/facturacion";

export async function GET() {
  return NextResponse.json(FACTURACION_MOCK);
}
