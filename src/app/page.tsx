import { SPECIES_DB, getAllRegions } from "@/data/species";
import { VenomExplorer } from "@/components/VenomExplorer";

export default function HomePage() {
  const allRegions = getAllRegions();
  const totalPapers = SPECIES_DB.reduce((acc, s) => acc + s.papers.length, 0);

  return (
    <VenomExplorer
      initialSpecies={SPECIES_DB}
      allRegions={allRegions}
      totalPapers={totalPapers}
    />
  );
}
