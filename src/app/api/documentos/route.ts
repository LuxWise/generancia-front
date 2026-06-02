import { NextResponse } from "next/server";
import { DOCUMENTOS_MOCK } from "@/mocks/documentos";

export async function GET() {
  return NextResponse.json(DOCUMENTOS_MOCK);
}
