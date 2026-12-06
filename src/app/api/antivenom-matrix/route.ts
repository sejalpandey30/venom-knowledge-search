import { NextRequest, NextResponse } from "next/server";
import { buildAntivenomMatrix } from "@/lib/matrices";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const product = searchParams.get("product")?.trim().toLowerCase() ?? "";
  const status = searchParams.get("status")?.trim().toLowerCase() ?? "";
  const region = searchParams.get("region")?.trim().toLowerCase() ?? "";
  const family = searchParams.get("family")?.trim().toLowerCase() ?? "";

  const { entries, products } = buildAntivenomMatrix();

  const filtered = entries.filter((entry) => {
    if (product && entry.productId.toLowerCase() !== product) return false;
    if (status && entry.status.toLowerCase() !== status) return false;
    if (family && entry.snakeFamily.toLowerCase() !== family) return false;
    if (
      region &&
      !entry.regions.some((r) => r.toLowerCase() === region)
    ) {
      return false;
    }
    return true;
  });

  return NextResponse.json({
    totalEntries: entries.length,
    count: filtered.length,
    products,
    entries: filtered,
  });
}
