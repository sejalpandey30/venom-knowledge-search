import { NextRequest, NextResponse } from "next/server";
import { SPECIES_DB } from "@/data/species";
import { searchSpecies } from "@/lib/search";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q") ?? undefined;
  const toxin = searchParams.get("toxin") ?? undefined;
  const family = searchParams.get("family") ?? undefined;
  const region = searchParams.get("region") ?? undefined;

  const ranked = searchSpecies({ q, toxin, family, region });

  return NextResponse.json({
    total: SPECIES_DB.length,
    count: ranked.length,
    filters: {
      q: q ?? null,
      toxin: toxin ?? null,
      family: family ?? null,
      region: region ?? null,
    },
    results: ranked.map((r) => ({
      ...r.species,
      score: r.score,
      matchedTerms: r.matchedTerms,
    })),
  });
}
