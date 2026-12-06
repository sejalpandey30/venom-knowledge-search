import { SEARCH_SYNONYMS, SPECIES_DB } from "@/data/species";
import type { RankedSpecies, SearchFilters, SpeciesRecord } from "@/types/venom";

/**
 * Builds a single lowercase searchable text blob for a species record.
 */
export function buildSearchBlob(species: SpeciesRecord): string {
  const parts: string[] = [
    species.name,
    species.common,
    species.family,
    species.regions.join(" "),
    species.fams.join(" "),
  ];

  if (species.full) {
    if (species.summary) parts.push(species.summary);
    if (species.distribution) parts.push(species.distribution);
    if (species.genome) parts.push(species.genome);
    if (species.clinical) parts.push(species.clinical);
    if (species.antivenom.length > 0) parts.push(species.antivenom.join(" "));
    for (const row of species.composition) {
      parts.push(row.population, row.finding);
    }
    for (const paper of species.papers) {
      parts.push(paper.citation);
    }
  }

  return parts.join(" ").toLowerCase();
}

const SEARCH_INDEX = new Map<string, string>(
  SPECIES_DB.map((species) => [species.id, buildSearchBlob(species)])
);

/**
 * Expands a query into direct terms plus curated domain synonyms.
 */
export function expandQueryTerms(query: string): {
  directTerms: string[];
  expandedTerms: string[];
} {
  const normalized = query.toLowerCase().trim();
  if (!normalized) {
    return { directTerms: [], expandedTerms: [] };
  }

  const directTerms = normalized.split(/\s+/).filter(Boolean);
  const extraSet = new Set<string>();

  for (const [phrase, synonyms] of Object.entries(SEARCH_SYNONYMS)) {
    if (normalized.includes(phrase)) {
      for (const syn of synonyms) {
        extraSet.add(syn.toLowerCase());
      }
    }
  }

  const allTerms = Array.from(new Set([...directTerms, ...extraSet]));
  return { directTerms, expandedTerms: allTerms };
}

/**
 * Scores a single species record against the parsed query terms.
 */
export function scoreSpecies(
  species: SpeciesRecord,
  query: string
): { score: number; matchedTerms: string[] } {
  const normalized = query.toLowerCase().trim();
  if (!normalized) {
    return { score: 1, matchedTerms: [] };
  }

  const { expandedTerms } = expandQueryTerms(normalized);
  const blob = SEARCH_INDEX.get(species.id) ?? buildSearchBlob(species);
  const nameLower = species.name.toLowerCase();
  const commonLower = species.common.toLowerCase();
  const famsLower = species.fams.join(" ").toLowerCase();
  const regionsLower = species.regions.join(" ").toLowerCase();

  let score = 0;
  const matched = new Set<string>();

  for (const term of expandedTerms) {
    let termHit = false;
    if (nameLower.includes(term)) {
      score += 5;
      termHit = true;
    }
    if (commonLower.includes(term)) {
      score += 4;
      termHit = true;
    }
    if (famsLower.includes(term)) {
      score += 3;
      termHit = true;
    }
    if (regionsLower.includes(term)) {
      score += 2;
      termHit = true;
    }
    if (blob.includes(term)) {
      score += 1;
      termHit = true;
    }
    if (termHit) {
      matched.add(term);
    }
  }

  return { score, matchedTerms: Array.from(matched) };
}

/**
 * Searches and filters the species database using query text, toxin family,
 * snake family, and region filters.
 */
export function searchSpecies(filters: SearchFilters = {}): RankedSpecies[] {
  const query = filters.q?.trim() ?? "";
  const toxin = filters.toxin?.trim() ?? "";
  const family = filters.family?.trim() ?? "";
  const region = filters.region?.trim() ?? "";

  const filtered = SPECIES_DB.filter((species) => {
    if (toxin && !species.fams.some((f) => f.toLowerCase() === toxin.toLowerCase())) {
      return false;
    }
    if (family && species.family.toLowerCase() !== family.toLowerCase()) {
      return false;
    }
    if (
      region &&
      !species.regions.some((r) => r.toLowerCase() === region.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const ranked: RankedSpecies[] = [];
  for (const species of filtered) {
    const { score, matchedTerms } = scoreSpecies(species, query);
    if (score > 0) {
      ranked.push({ species, score, matchedTerms });
    }
  }

  ranked.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (Number(b.species.full) !== Number(a.species.full)) {
      return Number(b.species.full) - Number(a.species.full);
    }
    return a.species.name.localeCompare(b.species.name);
  });

  return ranked;
}
