import { describe, expect, it } from "vitest";
import { SPECIES_DB, getSpeciesById } from "@/data/species";
import { searchSpecies } from "@/lib/search";
import { buildAntivenomMatrix, buildRegionalMatrix } from "@/lib/matrices";

describe("Venom Knowledge Search core data & search engine", () => {
  it("contains all 20 curated verified species", () => {
    expect(SPECIES_DB).toHaveLength(20);
    const ids = new Set(SPECIES_DB.map((s) => s.id));
    expect(ids.size).toBe(20);
    for (const species of SPECIES_DB) {
      expect(species.full).toBe(true);
      expect(species.papers.length).toBeGreaterThan(0);
      expect(species.fams.length).toBeGreaterThan(0);
      expect(species.regions.length).toBeGreaterThan(0);
    }
  });

  it("resolves species by id", () => {
    const cobra = getSpeciesById("naja_naja");
    expect(cobra?.name).toBe("Naja naja");
    expect(getSpeciesById("non_existent")).toBeUndefined();
  });

  it("expands domain synonyms such as metalloproteinase -> SVMP and cobra -> Naja", () => {
    const svmpResults = searchSpecies({ q: "metalloproteinase" });
    expect(svmpResults.length).toBeGreaterThan(0);
    expect(svmpResults.some((r) => r.species.id === "e_ocellatus")).toBe(true);

    const cobraResults = searchSpecies({ q: "cobra" });
    expect(cobraResults.some((r) => r.species.id === "naja_naja")).toBe(true);
    expect(cobraResults.some((r) => r.species.id === "n_kaouthia")).toBe(true);
  });

  it("filters accurately by toxin family, snake family, and region", () => {
    const pla2SriLanka = searchSpecies({ toxin: "PLA2", region: "Sri Lanka" });
    expect(pla2SriLanka.length).toBeGreaterThanOrEqual(4);
    for (const item of pla2SriLanka) {
      expect(item.species.fams).toContain("PLA2");
      expect(item.species.regions).toContain("Sri Lanka");
    }

    const elapids = searchSpecies({ family: "Elapidae" });
    expect(elapids.every((r) => r.species.family === "Elapidae")).toBe(true);
  });

  it("builds antivenom cross-reactivity matrix covering gaps and products", () => {
    const { entries, products } = buildAntivenomMatrix();
    expect(products.length).toBeGreaterThanOrEqual(10);
    expect(entries.length).toBeGreaterThanOrEqual(20);

    const hypnaleEntry = entries.find((e) => e.speciesId === "h_hypnale");
    expect(hypnaleEntry).toBeDefined();
    expect(hypnaleEntry?.status).toBe("none");
  });

  it("aggregates regional distribution and toxin-family matrix", () => {
    const { macroRegions, allSubRegions } = buildRegionalMatrix();
    expect(macroRegions.length).toBeGreaterThanOrEqual(5);
    expect(allSubRegions.some((r) => r.region === "India")).toBe(true);
  });
});
