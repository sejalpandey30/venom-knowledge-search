import { SPECIES_DB, TOXIN_FAMILIES } from "@/data/species";
import type {
  AntivenomEntry,
  CoverageStatus,
  RegionGroupSummary,
  SpeciesRecord,
  ToxinFamily,
} from "@/types/venom";

interface AntivenomMatcher {
  productId: string;
  productName: string;
  patterns: RegExp[];
  speciesIds?: string[];
}

const ANTIVENOM_PRODUCTS: AntivenomMatcher[] = [
  {
    productId: "ipav",
    productName: "Indian Polyvalent Antivenom (IPAV / Big Four)",
    patterns: [
      /indian polyvalent antivenom/i,
      /indian antivenoms?/i,
      /big four/i,
      /indian and sri lankan polyvalent/i,
      /ipav/i,
    ],
  },
  {
    productId: "vins",
    productName: "VINS Polyvalent Antivenom",
    patterns: [/vins polyvalent/i],
  },
  {
    productId: "echitab_plus",
    productName: "EchiTAb-Plus-ICP",
    patterns: [/echitab-plus/i],
  },
  {
    productId: "saimr",
    productName: "SAIMR Polyvalent Antivenom",
    patterns: [/saimr/i, /polyspecific antivenoms made in south africa/i],
  },
  {
    productId: "fav_afrique",
    productName: "Fav-Afrique",
    patterns: [/fav-afrique/i],
  },
  {
    productId: "crofab",
    productName: "CroFab (Ovine Fab)",
    patterns: [/crofab/i],
  },
  {
    productId: "anavip",
    productName: "Anavip (Equine F(ab')2)",
    patterns: [/anavip/i],
  },
  {
    productId: "latin_america_bothrops",
    productName: "Colombian / Costa Rican Antivenoms (INS-COL, PROBIOL, ICP)",
    patterns: [/ins-col/i, /probiol/i, /costa rican monospecific/i, /icp\)/i],
  },
  {
    productId: "butantan_crotalic",
    productName: "Butantan Anticrotalic Serum",
    patterns: [/butantan/i, /crotalus antivenom/i],
  },
  {
    productId: "brazil_antibothropic",
    productName: "Brazilian Commercial Antibothropic Antivenom",
    patterns: [/antibothropic antivenom/i],
  },
  {
    productId: "thai_monovalent_naja",
    productName: "Thai Naja kaouthia Monovalent Antivenom",
    patterns: [/thai n\. kaouthia monovalent/i],
  },
  {
    productId: "thai_rhodostoma",
    productName: "Thai C. rhodostoma Monovalent Antivenom",
    patterns: [/thai c\. rhodostoma monovalent/i],
  },
  {
    productId: "thai_neuro_polyvalent",
    productName: "Thai Neuro Polyvalent Antivenom",
    patterns: [/thai neuro polyvalent/i],
  },
  {
    productId: "csl_sea_snake",
    productName: "Australian CSL Sea Snake Antivenom",
    patterns: [/csl sea snake antivenom/i],
  },
  {
    productId: "csl_icp_taipan",
    productName: "bioCSL & ICP Taipan Antivenoms",
    patterns: [/biocsl/i, /csl antivenom/i],
  },
  {
    productId: "china_taiwan_krait",
    productName: "China Monovalent & Taiwan Neuro Bivalent Antivenoms",
    patterns: [/china’s monovalent/i, /taiwan’s neuro bivalent/i, /chinese antivenin/i],
  },
  {
    productId: "no_antivenom_hypnale",
    productName: "No Specific Antivenom (Symptomatic Management)",
    patterns: [/not part of the indian immunizing mixture/i],
    speciesIds: ["h_hypnale"],
  },
];

/**
 * Classifies coverage status strictly from curated literature antivenom notes.
 */
export function classifyCoverageStatus(notes: string[], summary?: string): CoverageStatus {
  const text = `${notes.join(" ")} ${summary ?? ""}`.toLowerCase();

  if (
    text.includes("no effective antivenom exists") ||
    text.includes("treated symptomatically")
  ) {
    return "none";
  }

  if (
    text.includes("poorly recognized") ||
    text.includes("poor neutralizing potency") ||
    text.includes("inadequate") ||
    text.includes("did not effectively neutralize") ||
    text.includes("did not reduce hemorrhage") ||
    text.includes("poor cross-neutralization") ||
    text.includes("disputes the use")
  ) {
    return "poor";
  }

  if (
    text.includes("less effective") ||
    text.includes("moderately neutralized") ||
    text.includes("partial recognition") ||
    text.includes("weakly recognized") ||
    text.includes("known gap") ||
    text.includes("efficacy against the north indian population was lacking") ||
    text.includes("did not block some other") ||
    text.includes("not n. nubiae or n. katiensis")
  ) {
    return "partial";
  }

  if (
    text.includes("effectively neutralized") ||
    text.includes("definitive treatment") ||
    text.includes("extensive cross-reactivity") ||
    text.includes("eliminated lethality") ||
    text.includes("neutralized the venom") ||
    text.includes("strongest paraspecific protection") ||
    text.includes("reacted with both venoms") ||
    text.includes("recognized all venom proteins")
  ) {
    return "effective";
  }

  return "informational";
}

/**
 * Builds the Antivenom Cross-Reactivity Matrix across all curated species.
 */
export function buildAntivenomMatrix(speciesList: readonly SpeciesRecord[] = SPECIES_DB): {
  entries: AntivenomEntry[];
  products: { productId: string; productName: string; speciesCount: number }[];
} {
  const entries: AntivenomEntry[] = [];

  for (const species of speciesList) {
    const matchedProducts = new Set<string>();
    const fullText = `${species.antivenom.join(" ")} ${species.summary ?? ""}`;

    for (const matcher of ANTIVENOM_PRODUCTS) {
      const idHit = matcher.speciesIds?.includes(species.id) ?? false;
      const patternHit = matcher.patterns.some((re) => re.test(fullText));
      if (idHit || patternHit) {
        matchedProducts.add(matcher.productId);

        const relevantNotes = species.antivenom.filter(
          (note) =>
            matcher.patterns.some((re) => re.test(note)) ||
            species.antivenom.length <= 2
        );

        const notesToUse =
          relevantNotes.length > 0 ? relevantNotes : species.antivenom;

        entries.push({
          productId: matcher.productId,
          productName: matcher.productName,
          speciesId: species.id,
          speciesName: species.name,
          speciesCommon: species.common,
          snakeFamily: species.family,
          regions: species.regions,
          status: classifyCoverageStatus(notesToUse, species.summary),
          notes: notesToUse,
          papers: species.papers,
        });
      }
    }

    if (matchedProducts.size === 0 && species.antivenom.length > 0) {
      entries.push({
        productId: `species_note_${species.id}`,
        productName: `${species.common} Antivenom Notes`,
        speciesId: species.id,
        speciesName: species.name,
        speciesCommon: species.common,
        snakeFamily: species.family,
        regions: species.regions,
        status: classifyCoverageStatus(species.antivenom, species.summary),
        notes: species.antivenom,
        papers: species.papers,
      });
    }
  }

  const productMap = new Map<string, { productName: string; speciesIds: Set<string> }>();
  for (const entry of entries) {
    const existing = productMap.get(entry.productId);
    if (existing) {
      existing.speciesIds.add(entry.speciesId);
    } else {
      productMap.set(entry.productId, {
        productName: entry.productName,
        speciesIds: new Set([entry.speciesId]),
      });
    }
  }

  const products = Array.from(productMap.entries())
    .map(([productId, val]) => ({
      productId,
      productName: val.productName,
      speciesCount: val.speciesIds.size,
    }))
    .sort((a, b) => b.speciesCount - a.speciesCount || a.productName.localeCompare(b.productName));

  return { entries, products };
}

const MACRO_REGION_MAP: Record<string, string> = {
  India: "South Asia",
  "Northeast India": "South Asia",
  "Sri Lanka": "South Asia",
  Pakistan: "South Asia",
  Bangladesh: "South Asia",
  "South Asia": "South Asia",
  "Southeast Asia": "Southeast & East Asia",
  Malaysia: "Southeast & East Asia",
  Thailand: "Southeast & East Asia",
  Indonesia: "Southeast & East Asia",
  Vietnam: "Southeast & East Asia",
  "South China": "Southeast & East Asia",
  China: "Southeast & East Asia",
  Taiwan: "Southeast & East Asia",
  Nigeria: "Sub-Saharan Africa",
  Kenya: "Sub-Saharan Africa",
  Tanzania: "Sub-Saharan Africa",
  "South Africa": "Sub-Saharan Africa",
  "Sub-Saharan Africa": "Sub-Saharan Africa",
  "West Africa": "Sub-Saharan Africa",
  "Middle East": "Middle East",
  "Arabian Peninsula": "Middle East",
  "North America": "Americas",
  "Costa Rica": "Americas",
  Colombia: "Americas",
  "Central America": "Americas",
  "South America": "Americas",
  Brazil: "Americas",
  Argentina: "Americas",
  Australia: "Australasia",
  "Papua New Guinea": "Australasia",
};

export function mapToMacroRegion(region: string): string {
  return MACRO_REGION_MAP[region] ?? "Other Regions";
}

/**
 * Computes regional distribution groups and toxin-family frequency matrices.
 */
export function buildRegionalMatrix(
  speciesList: readonly SpeciesRecord[] = SPECIES_DB
): {
  macroRegions: RegionGroupSummary[];
  allSubRegions: { region: string; macroRegion: string; speciesIds: string[] }[];
} {
  const macroMap = new Map<
    string,
    {
      subRegions: Set<string>;
      speciesIds: Set<string>;
    }
  >();

  const subRegionMap = new Map<string, Set<string>>();

  for (const species of speciesList) {
    for (const region of species.regions) {
      const macro = mapToMacroRegion(region);
      const entry = macroMap.get(macro) ?? {
        subRegions: new Set<string>(),
        speciesIds: new Set<string>(),
      };
      entry.subRegions.add(region);
      entry.speciesIds.add(species.id);
      macroMap.set(macro, entry);

      const subSet = subRegionMap.get(region) ?? new Set<string>();
      subSet.add(species.id);
      subRegionMap.set(region, subSet);
    }
  }

  const macroRegions: RegionGroupSummary[] = Array.from(macroMap.entries())
    .map(([macroRegion, data]) => {
      const speciesIds = Array.from(data.speciesIds);
      const groupSpecies = speciesList.filter((s) => data.speciesIds.has(s.id));

      const toxinCounts = Object.fromEntries(
        TOXIN_FAMILIES.map((t) => [t.code, 0])
      ) as Record<ToxinFamily, number>;

      const familyCounts = { Elapidae: 0, Viperidae: 0 };

      for (const sp of groupSpecies) {
        familyCounts[sp.family] += 1;
        for (const fam of sp.fams) {
          toxinCounts[fam] += 1;
        }
      }

      return {
        macroRegion,
        subRegions: Array.from(data.subRegions).sort((a, b) => a.localeCompare(b)),
        speciesCount: speciesIds.length,
        speciesIds,
        toxinCounts,
        familyCounts,
      };
    })
    .sort((a, b) => b.speciesCount - a.speciesCount);

  const allSubRegions = Array.from(subRegionMap.entries())
    .map(([region, ids]) => ({
      region,
      macroRegion: mapToMacroRegion(region),
      speciesIds: Array.from(ids),
    }))
    .sort((a, b) => b.speciesIds.length - a.speciesIds.length || a.region.localeCompare(b.region));

  return { macroRegions, allSubRegions };
}
