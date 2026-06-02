import { NextResponse } from "next/server";
import { COTIZACION_MOCK } from "@/mocks/cotizacion";

export async function GET() {
  return NextResponse.json(COTIZACION_MOCK);
}
