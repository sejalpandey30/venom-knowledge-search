import { SPECIES_DB } from "@/data/species";
import { buildRegionalMatrix } from "@/lib/matrices";
import { RegionalMatrixClient } from "@/components/RegionalMatrixClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regional Distribution & Toxin Matrix | Venom Knowledge Search",
  description:
    "Explore geographic distribution and toxin family presence across South Asia, Southeast Asia, Sub-Saharan Africa, Americas, Middle East, and Australasia.",
};

export default function RegionsPage() {
  const { macroRegions } = buildRegionalMatrix();

  return (
    <RegionalMatrixClient
      macroRegions={macroRegions}
      speciesList={SPECIES_DB}
    />
  );
}
