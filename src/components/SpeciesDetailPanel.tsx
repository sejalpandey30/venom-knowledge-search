"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  FlaskConical,
  Globe2,
  ShieldAlert,
  Stethoscope,
  Dna,
} from "lucide-react";
import type { SpeciesRecord } from "@/types/venom";

interface SpeciesDetailPanelProps {
  species: SpeciesRecord;
  showPermalink?: boolean;
}

export function SpeciesDetailPanel({
  species,
  showPermalink = true,
}: SpeciesDetailPanelProps) {
  const [copied, setCopied] = useState(false);

  const paperUrlById = new Map(species.papers.map((p) => [p.id, p.url]));

  async function handleCopyJson() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(species, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <section
      aria-label={`${species.name} knowledge profile`}
      className="rounded-xl border border-line bg-surface p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="m-0 text-xl font-bold">
              <i>{species.name}</i>
            </h2>
            <span className="text-sm text-mute">({species.common})</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {species.fams.map((fam) => (
              <span
                key={fam}
                className="inline-flex items-center rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent"
              >
                {fam}
              </span>
            ))}
            <span className="inline-flex items-center rounded-full bg-chip px-2.5 py-0.5 text-xs font-medium text-ink">
              {species.family}
            </span>
            {species.regions.map((region) => (
              <span
                key={region}
                className="inline-flex items-center rounded-full border border-line bg-canvas px-2.5 py-0.5 text-xs text-mute"
              >
                {region}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink hover:border-accent"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent" />
                <span>Copied JSON</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy JSON</span>
              </>
            )}
          </button>

          {showPermalink && (
            <Link
              href={`/species/${species.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accent-ink hover:opacity-90"
            >
              <span>Full Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {!species.full ? (
        <div className="mt-4 rounded-lg bg-warn-bg p-3 text-sm text-warn">
          Placeholder: the knowledge file for this species has not been built yet. Family, region and toxin-family tags come from the initial planning table and are not yet verified against UniProt or the literature.
        </div>
      ) : (
        <div className="mt-4 space-y-5">
          {species.summary && (
            <p className="m-0 text-sm leading-relaxed text-ink">{species.summary}</p>
          )}

          {species.distribution && (
            <div>
              <h3 className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-mute">
                <Globe2 className="h-4 w-4 text-accent" />
                <span>Distribution</span>
              </h3>
              <p className="m-0 text-sm text-ink">{species.distribution}</p>
            </div>
          )}

          {species.composition.length > 0 && (
            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-mute">
                <FlaskConical className="h-4 w-4 text-accent" />
                <span>Venom Composition</span>
              </h3>
              <div className="overflow-x-auto rounded-lg border border-line">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line bg-canvas text-xs uppercase text-mute">
                      <th className="px-3 py-2 font-semibold">Population / Focus</th>
                      <th className="px-3 py-2 font-semibold">Finding</th>
                      <th className="px-3 py-2 font-semibold">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {species.composition.map((row, idx) => {
                      const sourceUrl = paperUrlById.get(row.sourceId);
                      return (
                        <tr
                          key={`${row.population}-${idx}`}
                          className="border-b border-line last:border-b-0"
                        >
                          <td className="px-3 py-2 font-medium text-ink align-top whitespace-nowrap">
                            {row.population}
                          </td>
                          <td className="px-3 py-2 text-ink align-top">{row.finding}</td>
                          <td className="px-3 py-2 align-top whitespace-nowrap">
                            {sourceUrl ? (
                              <a
                                href={sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded bg-chip px-2 py-0.5 text-xs font-semibold text-accent hover:underline"
                              >
                                {row.sourceId}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ) : (
                              <span className="rounded bg-chip px-2 py-0.5 text-xs font-semibold">
                                {row.sourceId}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {species.genome && (
            <div>
              <h3 className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-mute">
                <Dna className="h-4 w-4 text-accent" />
                <span>Genome &amp; Gene Families</span>
              </h3>
              <p className="m-0 text-sm text-ink">{species.genome}</p>
            </div>
          )}

          {species.clinical && (
            <div>
              <h3 className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-mute">
                <Stethoscope className="h-4 w-4 text-accent" />
                <span>Clinical Picture</span>
              </h3>
              <p className="m-0 text-sm text-ink">{species.clinical}</p>
            </div>
          )}

          {species.antivenom.length > 0 && (
            <div>
              <h3 className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-mute">
                <ShieldAlert className="h-4 w-4 text-accent" />
                <span>Antivenom Neutralization &amp; Gaps</span>
              </h3>
              <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-ink">
                {species.antivenom.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {species.papers.length > 0 && (
            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-mute">
                <FileText className="h-4 w-4 text-accent" />
                <span>Key Literature ({species.papers.length})</span>
              </h3>
              <ul className="m-0 list-none space-y-2 p-0 text-sm">
                {species.papers.map((paper) => (
                  <li
                    key={paper.id}
                    className="flex items-start gap-2 rounded-lg border border-line bg-canvas p-2.5"
                  >
                    <span className="mt-0.5 rounded bg-chip px-1.5 py-0.5 text-xs font-bold text-accent">
                      {paper.id}
                    </span>
                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-start justify-between gap-2 text-accent hover:underline"
                    >
                      <span>{paper.citation}</span>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
