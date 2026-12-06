import { NextResponse } from "next/server";
import { buildRegionalMatrix } from "@/lib/matrices";

export async function GET() {
  const matrix = buildRegionalMatrix();
  return NextResponse.json(matrix);
}
