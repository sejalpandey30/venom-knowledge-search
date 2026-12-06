import { NextResponse } from "next/server";
import { SPECIES_DB, TOXIN_FAMILIES, getAllRegions } from "@/data/species";
import { buildAntivenomMatrix } from "@/lib/matrices";

export async function GET() {
  const { products } = buildAntivenomMatrix();
  return NextResponse.json({
    status: "ok",
    service: "venom-knowledge-search",
    counts: {
      species: SPECIES_DB.length,
      verifiedSpecies: SPECIES_DB.filter((s) => s.full).length,
      toxinFamilies: TOXIN_FAMILIES.length,
      regions: getAllRegions().length,
      antivenomProducts: products.length,
      totalPapers: SPECIES_DB.reduce((acc, s) => acc + s.papers.length, 0),
    },
    timestamp: new Date().toISOString(),
  });
}
