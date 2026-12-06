"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GitCompare, Plus, X } from "lucide-react";
import type { SpeciesRecord } from "@/types/venom";

interface CompareClientProps {
  speciesList: readonly SpeciesRecord[];
  initialIds: string[];
}

export function CompareClient({ speciesList, initialIds }: CompareClientProps) {
  const defaultIds =
    initialIds.length > 0
      ? initialIds.slice(0, 3)
      : ["naja_naja", "b_caeruleus", "d_russelii"];

  const [selectedIds, setSelectedIds] = useState<string[]>(defaultIds);

  const selectedSpecies = useMemo(
    () =>
      selectedIds
        .map((id) => speciesList.find((s) => s.id === id))
        .filter((s): s is SpeciesRecord => Boolean(s)),
    [selectedIds, speciesList]
  );

  function addSpecies(id: string) {
    if (!id || selectedIds.includes(id) || selectedIds.length >= 3) return;
    setSelectedIds([...selectedIds, id]);
  }

  function removeSpecies(id: string) {
    setSelectedIds(selectedIds.filter((item) => item !== id));
  }

  const availableOptions = speciesList.filter(
    (s) => !selectedIds.includes(s.id)
  );

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-line bg-surface p-5">
        <h1 className="m-0 flex items-center gap-2 text-2xl font-bold text-ink">
          <GitCompare className="h-6 w-6 text-accent" />
          <span>Side-by-Side Species Comparison</span>
        </h1>
        <p className="mt-1.5 text-sm text-mute">
          Compare up to 3 venomous snake species across toxin families, regional distribution, proteomics findings, clinical picture, and antivenom performance.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {selectedSpecies.map((s) => (
            <span
              key={s.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent bg-accent/15 px-3 py-1 text-xs font-semibold text-accent"
            >
              <i>{s.name}</i>
              <button
                type="button"
                onClick={() => removeSpecies(s.id)}
                aria-label={`Remove ${s.name}`}
                className="rounded-full p-0.5 hover:bg-accent/20"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}

          {selectedIds.length < 3 && (
            <div className="flex items-center gap-1.5">
              <Plus className="h-4 w-4 text-mute" />
              <select
                aria-label="Add species to comparison"
                value=""
                onChange={(e) => addSpecies(e.target.value)}
                className="rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
              >
                <option value="">Add species ({3 - selectedIds.length} slots left)...</option>
                {availableOptions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.common})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {selectedSpecies.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-mute">
          Select at least one species above to compare.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-canvas">
                <th className="w-44 px-4 py-3 text-xs uppercase text-mute">
                  Attribute
                </th>
                {selectedSpecies.map((s) => (
                  <th key={s.id} className="min-w-[240px] px-4 py-3">
                    <Link
                      href={`/species/${s.id}`}
                      className="text-base font-bold text-accent hover:underline"
                    >
                      <i>{s.name}</i>
                    </Link>
                    <div className="text-xs font-normal text-mute">{s.common}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-semibold text-mute align-top">Snake Family</td>
                {selectedSpecies.map((s) => (
                  <td key={s.id} className="px-4 py-3 align-top text-ink">
                    {s.family}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-semibold text-mute align-top">Toxin Families</td>
                {selectedSpecies.map((s) => (
                  <td key={s.id} className="px-4 py-3 align-top">
                    <div className="flex flex-wrap gap-1">
                      {s.fams.map((f) => (
                        <span
                          key={f}
                          className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-semibold text-mute align-top">Regions</td>
                {selectedSpecies.map((s) => (
                  <td key={s.id} className="px-4 py-3 align-top text-ink">
                    {s.regions.join(", ")}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-semibold text-mute align-top">Summary</td>
                {selectedSpecies.map((s) => (
                  <td key={s.id} className="px-4 py-3 align-top text-xs leading-relaxed text-ink">
                    {s.summary ?? "—"}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-semibold text-mute align-top">Composition</td>
                {selectedSpecies.map((s) => (
                  <td key={s.id} className="px-4 py-3 align-top text-xs text-ink">
                    <ul className="m-0 list-disc space-y-1.5 pl-4">
                      {s.composition.map((c, idx) => (
                        <li key={idx}>
                          <strong>{c.population}:</strong> {c.finding}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-semibold text-mute align-top">Clinical &amp; Genome</td>
                {selectedSpecies.map((s) => (
                  <td key={s.id} className="px-4 py-3 align-top text-xs text-ink space-y-2">
                    {s.clinical && (
                      <div>
                        <strong>Clinical:</strong> {s.clinical}
                      </div>
                    )}
                    {s.genome && (
                      <div>
                        <strong>Genome:</strong> {s.genome}
                      </div>
                    )}
                    {!s.clinical && !s.genome && <span className="text-mute">—</span>}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-mute align-top">Antivenom</td>
                {selectedSpecies.map((s) => (
                  <td key={s.id} className="px-4 py-3 align-top text-xs text-ink">
                    <ul className="m-0 list-disc space-y-1.5 pl-4">
                      {s.antivenom.map((a, idx) => (
                        <li key={idx}>{a}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
