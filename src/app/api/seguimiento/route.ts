import { NextResponse } from "next/server";
import { SEGUIMIENTO_MOCK } from "@/mocks/seguimiento";

export async function GET() {
  return NextResponse.json(SEGUIMIENTO_MOCK);
}
