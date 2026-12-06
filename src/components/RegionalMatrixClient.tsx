"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Globe2, Check, Minus, ExternalLink } from "lucide-react";
import { TOXIN_FAMILIES } from "@/data/species";
import type { RegionGroupSummary, SpeciesRecord } from "@/types/venom";

interface RegionalMatrixClientProps {
  macroRegions: RegionGroupSummary[];
  speciesList: readonly SpeciesRecord[];
}

export function RegionalMatrixClient({
  macroRegions,
  speciesList,
}: RegionalMatrixClientProps) {
  const [selectedMacro, setSelectedMacro] = useState<string>("");

  const activeSpecies = useMemo(() => {
    if (!selectedMacro) return speciesList;
    const group = macroRegions.find((m) => m.macroRegion === selectedMacro);
    if (!group) return speciesList;
    const idSet = new Set(group.speciesIds);
    return speciesList.filter((s) => idSet.has(s.id));
  }, [macroRegions, selectedMacro, speciesList]);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-line bg-surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="m-0 flex items-center gap-2 text-2xl font-bold text-ink">
              <Globe2 className="h-6 w-6 text-accent" />
              <span>Regional Distribution &amp; Toxin Matrix</span>
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-mute">
              Compare how medically important Elapidae and Viperidae species and major toxin families distribute across global snakebite regions. Click any macro-region card to filter the Species × Toxin matrix below.
            </p>
          </div>
          <Link
            href="/api/regions"
            target="_blank"
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-accent hover:border-accent"
          >
            <span>JSON API</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Macro-region cards */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {macroRegions.map((group) => {
            const active = selectedMacro === group.macroRegion;
            return (
              <button
                key={group.macroRegion}
                type="button"
                onClick={() =>
                  setSelectedMacro(active ? "" : group.macroRegion)
                }
                className={`rounded-xl border p-4 text-left transition-all ${
                  active
                    ? "border-accent bg-canvas ring-1 ring-accent"
                    : "border-line bg-canvas hover:border-accent"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-ink">
                    {group.macroRegion}
                  </span>
                  <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
                    {group.speciesCount} species
                  </span>
                </div>

                <div className="mt-1 text-xs text-mute">
                  {group.subRegions.join(" · ")}
                </div>

                <div className="mt-3 flex items-center gap-3 text-xs">
                  <span className="rounded bg-chip px-2 py-0.5 font-medium text-ink">
                    Elapidae: {group.familyCounts.Elapidae}
                  </span>
                  <span className="rounded bg-chip px-2 py-0.5 font-medium text-ink">
                    Viperidae: {group.familyCounts.Viperidae}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {TOXIN_FAMILIES.map((tf) => {
                    const cnt = group.toxinCounts[tf.code];
                    if (!cnt) return null;
                    return (
                      <span
                        key={tf.code}
                        className="rounded border border-line bg-surface px-1.5 py-0.5 text-[11px] text-ink"
                      >
                        {tf.code}: <strong>{cnt}</strong>
                      </span>
                    );
                  })}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-mute">
        <span>
          Matrix showing <strong className="text-ink">{activeSpecies.length}</strong> species
          {selectedMacro ? ` in ${selectedMacro}` : " across all regions"}
        </span>
        {selectedMacro && (
          <button
            type="button"
            onClick={() => setSelectedMacro("")}
            className="text-accent hover:underline"
          >
            Show all regions
          </button>
        )}
      </div>

      {/* Species x Toxin Matrix */}
      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-line bg-canvas uppercase text-mute">
              <th className="px-4 py-3 font-semibold">Species</th>
              <th className="px-3 py-3 font-semibold">Family</th>
              <th className="px-3 py-3 font-semibold">Regions</th>
              {TOXIN_FAMILIES.map((tf) => (
                <th
                  key={tf.code}
                  title={tf.label}
                  className="px-2.5 py-3 text-center font-semibold"
                >
                  {tf.code}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeSpecies.map((species) => (
              <tr
                key={species.id}
                className="border-b border-line last:border-b-0 hover:bg-canvas/50"
              >
                <td className="px-4 py-2.5">
                  <Link
                    href={`/species/${species.id}`}
                    className="font-semibold text-accent hover:underline"
                  >
                    <i>{species.name}</i>
                  </Link>
                  <div className="text-[11px] text-mute">{species.common}</div>
                </td>
                <td className="px-3 py-2.5 whitespace-nowrap text-ink">
                  {species.family}
                </td>
                <td className="px-3 py-2.5 text-mute">
                  {species.regions.join(", ")}
                </td>
                {TOXIN_FAMILIES.map((tf) => {
                  const present = species.fams.includes(tf.code);
                  return (
                    <td key={tf.code} className="px-2.5 py-2.5 text-center">
                      {present ? (
                        <span
                          title={`${species.name} has ${tf.code}`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent/15 text-accent"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      ) : (
                        <span className="inline-flex h-6 w-6 items-center justify-center text-mute/40">
                          <Minus className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
