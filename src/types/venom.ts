export type SnakeFamily = "Elapidae" | "Viperidae";

export type ToxinFamily =
  | "3FTx"
  | "PLA2"
  | "SVMP"
  | "SVSP"
  | "CRISP"
  | "CTL"
  | "Kunitz";

export interface CompositionFinding {
  population: string;
  finding: string;
  sourceId: string;
}

export interface PaperReference {
  id: string;
  citation: string;
  url: string;
}

export interface SpeciesRecord {
  id: string;
  name: string;
  common: string;
  family: SnakeFamily;
  regions: string[];
  fams: ToxinFamily[];
  full: boolean;
  summary?: string;
  distribution?: string;
  composition: CompositionFinding[];
  genome?: string;
  clinical?: string;
  antivenom: string[];
  papers: PaperReference[];
}

export interface SearchFilters {
  q?: string;
  toxin?: string;
  family?: string;
  region?: string;
}

export interface RankedSpecies {
  species: SpeciesRecord;
  score: number;
  matchedTerms: string[];
}

export type CoverageStatus =
  | "effective"
  | "partial"
  | "poor"
  | "none"
  | "informational";

export interface AntivenomEntry {
  productId: string;
  productName: string;
  speciesId: string;
  speciesName: string;
  speciesCommon: string;
  snakeFamily: SnakeFamily;
  regions: string[];
  status: CoverageStatus;
  notes: string[];
  papers: PaperReference[];
}

export interface RegionGroupSummary {
  macroRegion: string;
  subRegions: string[];
  speciesCount: number;
  speciesIds: string[];
  toxinCounts: Record<ToxinFamily, number>;
  familyCounts: Record<SnakeFamily, number>;
}
