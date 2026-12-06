"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ExternalLink, ShieldAlert, Filter, RotateCcw } from "lucide-react";
import type { AntivenomEntry, CoverageStatus } from "@/types/venom";

const STATUS_META: Record<
  CoverageStatus,
  { label: string; badgeClass: string; description: string }
> = {
  effective: {
    label: "Effective / Neutralizing",
    badgeClass: "bg-accent/15 text-accent border-accent/30",
    description: "Literature notes neutralization or broad immunodepletion/recognition.",
  },
  partial: {
    label: "Partial / Population-Dependent",
    badgeClass: "bg-warn-bg text-warn border-warn/30",
    description: "Moderate, selective, or geographically variable neutralization.",
  },
  poor: {
    label: "Poor / Inadequate",
    badgeClass: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
    description: "Poor neutralization, weak recognition of key toxins, or disputed efficacy.",
  },
  none: {
    label: "No Specific Antivenom",
    badgeClass: "bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/40",
    description: "Species absent from immunizing mixtures; symptomatic treatment only.",
  },
  informational: {
    label: "Production / Context Note",
    badgeClass: "bg-chip text-ink border-line",
    description: "Contextual findings relevant to antivenom manufacturing or sourcing.",
  },
};

interface AntivenomMatrixClientProps {
  entries: AntivenomEntry[];
  products: { productId: string; productName: string; speciesCount: number }[];
  allRegions: string[];
}

export function AntivenomMatrixClient({
  entries,
  products,
  allRegions,
}: AntivenomMatrixClientProps) {
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<CoverageStatus | "">("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedFamily, setSelectedFamily] = useState("");

  const filtered = useMemo(() => {
    return entries.filter((entry) => {
      if (selectedProduct && entry.productId !== selectedProduct) return false;
      if (selectedStatus && entry.status !== selectedStatus) return false;
      if (selectedFamily && entry.snakeFamily !== selectedFamily) return false;
      if (selectedRegion && !entry.regions.includes(selectedRegion)) return false;
      return true;
    });
  }, [entries, selectedProduct, selectedStatus, selectedRegion, selectedFamily]);

  const statusCounts = useMemo(() => {
    const counts: Record<CoverageStatus, number> = {
      effective: 0,
      partial: 0,
      poor: 0,
      none: 0,
      informational: 0,
    };
    for (const e of entries) {
      counts[e.status] += 1;
    }
    return counts;
  }, [entries]);

  const hasFilters = Boolean(
    selectedProduct || selectedStatus || selectedRegion || selectedFamily
  );

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-line bg-surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="m-0 flex items-center gap-2 text-2xl font-bold text-ink">
              <ShieldAlert className="h-6 w-6 text-accent" />
              <span>Antivenom Cross-Reactivity Matrix</span>
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-mute">
              Structured neutralization, immunorecognition, and geographic coverage findings extracted from the curated literature across {products.length} antivenom products and clinical contexts.
            </p>
          </div>
          <Link
            href="/api/antivenom-matrix"
            target="_blank"
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-accent hover:border-accent"
          >
            <span>JSON API</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Status KPI Cards */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {(["effective", "partial", "poor", "none"] as CoverageStatus[]).map((st) => {
            const meta = STATUS_META[st];
            const active = selectedStatus === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStatus(active ? "" : st)}
                className={`rounded-xl border p-3 text-left transition-all ${
                  active
                    ? "border-accent bg-canvas ring-1 ring-accent"
                    : "border-line bg-canvas hover:border-accent"
                }`}
              >
                <div className="text-xl font-bold text-ink">{statusCounts[st]}</div>
                <div className="mt-0.5 text-xs font-semibold text-ink">{meta.label}</div>
                <div className="mt-1 text-[11px] text-mute line-clamp-2">
                  {meta.description}
                </div>
              </button>
            );
          })}
        </div>

        {/* Filter Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-mute">
            <Filter className="h-3.5 w-3.5" />
            <span>Filter:</span>
          </div>

          <select
            aria-label="Filter by antivenom product"
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="max-w-xs rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
          >
            <option value="">All Antivenom Products ({products.length})</option>
            {products.map((p) => (
              <option key={p.productId} value={p.productId}>
                {p.productName} ({p.speciesCount})
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by region"
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
          >
            <option value="">All Regions</option>
            {allRegions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by snake family"
            value={selectedFamily}
            onChange={(e) => setSelectedFamily(e.target.value)}
            className="rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
          >
            <option value="">All Families</option>
            <option value="Elapidae">Elapidae</option>
            <option value="Viperidae">Viperidae</option>
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSelectedProduct("");
                setSelectedStatus("");
                setSelectedRegion("");
                setSelectedFamily("");
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs text-mute hover:border-accent hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="text-xs text-mute">
        Showing <strong className="text-ink">{filtered.length}</strong> of {entries.length} antivenom-species relationships
      </div>

      {/* Matrix Table */}
      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-canvas text-xs uppercase text-mute">
              <th className="px-4 py-3 font-semibold">Antivenom / Context</th>
              <th className="px-4 py-3 font-semibold">Species</th>
              <th className="px-4 py-3 font-semibold">Coverage Signal</th>
              <th className="px-4 py-3 font-semibold">Evidence &amp; Limitations</th>
              <th className="px-4 py-3 font-semibold">Sources</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry, idx) => {
              const meta = STATUS_META[entry.status];
              return (
                <tr
                  key={`${entry.productId}-${entry.speciesId}-${idx}`}
                  className="border-b border-line last:border-b-0 hover:bg-canvas/50"
                >
                  <td className="px-4 py-3 align-top font-medium text-ink">
                    <div>{entry.productName}</div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {entry.regions.slice(0, 3).map((r) => (
                        <span
                          key={r}
                          className="rounded bg-chip px-1.5 py-0.5 text-[10px] text-mute"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <Link
                      href={`/species/${entry.speciesId}`}
                      className="font-semibold text-accent hover:underline"
                    >
                      <i>{entry.speciesName}</i>
                    </Link>
                    <div className="text-xs text-mute">{entry.speciesCommon}</div>
                    <div className="mt-0.5 text-[11px] text-mute">{entry.snakeFamily}</div>
                  </td>
                  <td className="px-4 py-3 align-top whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-ink max-w-md">
                    <ul className="m-0 list-disc space-y-1 pl-4">
                      {entry.notes.map((n, i) => (
                        <li key={i}>{n}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="flex flex-wrap gap-1">
                      {entry.papers.map((p) => (
                        <a
                          key={p.id}
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={p.citation}
                          className="inline-flex items-center gap-0.5 rounded bg-chip px-1.5 py-0.5 text-xs font-semibold text-accent hover:underline"
                        >
                          {p.id}
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
