"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, ArrowRight, RotateCcw } from "lucide-react";
import { TOXIN_FAMILIES } from "@/data/species";
import { searchSpecies } from "@/lib/search";
import { SpeciesDetailPanel } from "@/components/SpeciesDetailPanel";
import type { SpeciesRecord, ToxinFamily } from "@/types/venom";

const QUICK_QUERIES = [
  "cobra",
  "PLA2",
  "Sri Lanka",
  "antivenom",
  "metalloproteinase",
  "neurotoxin",
];

interface VenomExplorerProps {
  initialSpecies: readonly SpeciesRecord[];
  allRegions: string[];
  totalPapers: number;
}

export function VenomExplorer({
  initialSpecies,
  allRegions,
  totalPapers,
}: VenomExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedToxin, setSelectedToxin] = useState<ToxinFamily | "">("");
  const [selectedFamily, setSelectedFamily] = useState<string>("");
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [apiCount, setApiCount] = useState<number | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const rankedResults = useMemo(
    () =>
      searchSpecies({
        q: query,
        toxin: selectedToxin,
        family: selectedFamily,
        region: selectedRegion,
      }),
    [query, selectedToxin, selectedFamily, selectedRegion]
  );

  // Sync with live Next.js API endpoint for end-to-end backend validation
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedToxin) params.set("toxin", selectedToxin);
    if (selectedFamily) params.set("family", selectedFamily);
    if (selectedRegion) params.set("region", selectedRegion);

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/species?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setApiCount(data.count);
        }
      } catch {
        // Ignore abort errors on rapid typing
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, selectedToxin, selectedFamily, selectedRegion]);

  const selectedSpecies = useMemo(
    () => initialSpecies.find((s) => s.id === selectedId) ?? null,
    [initialSpecies, selectedId]
  );

  const hasFilters = Boolean(
    query.trim() || selectedToxin || selectedFamily || selectedRegion
  );

  function resetFilters() {
    setQuery("");
    setSelectedToxin("");
    setSelectedFamily("");
    setSelectedRegion("");
  }

  function handleSelectCard(id: string) {
    setSelectedId(id);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  return (
    <div className="space-y-5">
      {/* Hero & KPI Summary */}
      <div className="rounded-xl border border-line bg-surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="m-0 text-2xl font-bold tracking-tight text-ink">
              Venom Knowledge Search
            </h1>
            <p className="mt-1.5 text-sm text-mute">
              Search by species, toxin family, geographic region, antivenom, or peer-reviewed paper.
              Built from {initialSpecies.length} medically important snake species linked to {totalPapers} primary literature sources.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link
              href="/antivenom"
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-canvas px-3 py-2 font-medium text-ink hover:border-accent"
            >
              <span>Explore Antivenom Matrix</span>
              <ArrowRight className="h-3.5 w-3.5 text-accent" />
            </Link>
            <Link
              href="/regions"
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-canvas px-3 py-2 font-medium text-ink hover:border-accent"
            >
              <span>Regional Toxin Matrix</span>
              <ArrowRight className="h-3.5 w-3.5 text-accent" />
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
          <input
            id="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: cobra, PLA2, Sri Lanka, antivenom, metalloproteinase"
            aria-label="Search venom knowledge base"
            autoComplete="off"
            className="w-full rounded-xl border border-line bg-canvas py-3 pl-10 pr-10 text-base text-ink placeholder:text-mute focus:border-accent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-mute hover:bg-chip hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Quick suggestions */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-mute">
          <span>Quick queries:</span>
          {QUICK_QUERIES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="rounded-full border border-line bg-canvas px-2.5 py-0.5 text-xs text-ink hover:border-accent"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Faceted Filters */}
        <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-mute">
              Toxin Family:
            </span>
            {TOXIN_FAMILIES.map((fam) => {
              const active = selectedToxin === fam.code;
              return (
                <button
                  key={fam.code}
                  type="button"
                  title={`${fam.label}: ${fam.description}`}
                  onClick={() =>
                    setSelectedToxin(active ? "" : fam.code)
                  }
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-line bg-chip text-ink hover:border-accent"
                  }`}
                >
                  {fam.code}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <label htmlFor="family-filter" className="text-xs font-semibold uppercase tracking-wide text-mute">
                Snake Family:
              </label>
              <select
                id="family-filter"
                value={selectedFamily}
                onChange={(e) => setSelectedFamily(e.target.value)}
                className="rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
              >
                <option value="">All Families</option>
                <option value="Elapidae">Elapidae</option>
                <option value="Viperidae">Viperidae</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <label htmlFor="region-filter" className="text-xs font-semibold uppercase tracking-wide text-mute">
                Region:
              </label>
              <select
                id="region-filter"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
              >
                <option value="">All Regions ({allRegions.length})</option>
                {allRegions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs text-mute hover:border-accent hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-mute">
        <span>
          Showing <strong className="text-ink">{rankedResults.length}</strong> of{" "}
          {initialSpecies.length} species
          {apiCount !== null && apiCount === rankedResults.length
            ? " (API synced)"
            : ""}
        </span>
        {query.trim() && (
          <span>Sorted by relevance score &amp; domain synonym match</span>
        )}
      </div>

      {/* Species Grid */}
      {rankedResults.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-mute">
          No matches found. Try a species name, toxin family like <code>PLA2</code>, or clear your region filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rankedResults.map(({ species, score }) => {
            const isSelected = selectedId === species.id;
            return (
              <div
                key={species.id}
                role="button"
                tabIndex={0}
                onClick={() => handleSelectCard(species.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectCard(species.id);
                  }
                }}
                className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-3.5 transition-all ${
                  isSelected
                    ? "border-accent bg-surface ring-1 ring-accent"
                    : "border-line bg-surface hover:border-accent"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-base font-bold text-ink">
                        <i>{species.name}</i>
                      </div>
                      <div className="text-xs italic text-mute">
                        {species.common}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-chip px-2 py-0.5 text-[11px] font-medium text-ink">
                      {species.family}
                    </span>
                  </div>

                  {species.summary && (
                    <p className="mt-2 line-clamp-2 text-xs text-mute">
                      {species.summary}
                    </p>
                  )}
                </div>

                <div className="mt-3">
                  <div className="flex flex-wrap gap-1">
                    {species.fams.map((f) => (
                      <span
                        key={f}
                        className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent"
                      >
                        {f}
                      </span>
                    ))}
                    {!species.full && (
                      <span className="rounded-full bg-warn-bg px-2 py-0.5 text-[11px] text-warn">
                        placeholder
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2 text-[11px] text-mute">
                    <span className="truncate">
                      {species.regions.slice(0, 3).join(" · ")}
                      {species.regions.length > 3
                        ? ` +${species.regions.length - 3}`
                        : ""}
                    </span>
                    <span className="shrink-0 font-medium text-accent">
                      {query.trim() ? `score ${score} · ` : ""}
                      {species.papers.length} papers
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Inline Selected Species Detail */}
      <div ref={detailRef}>
        {selectedSpecies && (
          <SpeciesDetailPanel species={selectedSpecies} showPermalink={true} />
        )}
      </div>
    </div>
  );
}
