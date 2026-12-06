import { NextResponse } from "next/server";
import { getSpeciesById } from "@/data/species";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const species = getSpeciesById(id);

  if (!species) {
    return NextResponse.json(
      { error: "Species not found", id },
      { status: 404 }
    );
  }

  return NextResponse.json({ species });
}
