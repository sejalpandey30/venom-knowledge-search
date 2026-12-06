"use client";

import { useState } from "react";
import { Code2, Play, ExternalLink } from "lucide-react";

const ENDPOINTS = [
  {
    method: "GET",
    path: "/api/health",
    description: "Health status and curated dataset counts.",
  },
  {
    method: "GET",
    path: "/api/species?q=metalloproteinase&region=India",
    description: "Weighted search with synonym expansion + toxin/family/region filters.",
  },
  {
    method: "GET",
    path: "/api/species/naja_naja",
    description: "Fetch a single species knowledge profile by ID.",
  },
  {
    method: "GET",
    path: "/api/antivenom-matrix?status=poor",
    description: "Antivenom cross-reactivity matrix filterable by product, status, region, or family.",
  },
  {
    method: "GET",
    path: "/api/regions",
    description: "Regional distribution summaries and toxin-family frequencies.",
  },
];

export function ApiDocsClient() {
  const [selectedPath, setSelectedPath] = useState(ENDPOINTS[0].path);
  const [responseBody, setResponseBody] = useState<string>("");
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  async function runEndpoint(path: string) {
    setSelectedPath(path);
    setLoading(true);
    try {
      const res = await fetch(path);
      setStatusCode(res.status);
      const data = await res.json();
      setResponseBody(JSON.stringify(data, null, 2));
    } catch (err) {
      setStatusCode(500);
      setResponseBody(String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-line bg-surface p-5">
        <h1 className="m-0 flex items-center gap-2 text-2xl font-bold text-ink">
          <Code2 className="h-6 w-6 text-accent" />
          <span>Venom Knowledge REST API</span>
        </h1>
        <p className="mt-1.5 text-sm text-mute">
          Full-stack Next.js App Router API endpoints exposing the curated venomics dataset, synonym-aware search engine, antivenom cross-reactivity matrix, and regional summaries.
        </p>

        <div className="mt-4 space-y-2.5">
          {ENDPOINTS.map((ep) => (
            <div
              key={ep.path}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-canvas p-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-accent/15 px-2 py-0.5 text-xs font-bold text-accent">
                    {ep.method}
                  </span>
                  <code className="text-xs font-semibold text-ink">{ep.path}</code>
                </div>
                <p className="mt-1 text-xs text-mute">{ep.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => runEndpoint(ep.path)}
                  className="inline-flex items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accent-ink hover:opacity-90"
                >
                  <Play className="h-3 w-3" />
                  <span>Try Live</span>
                </button>
                <a
                  href={ep.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${ep.path} in new tab`}
                  className="inline-flex items-center rounded-lg border border-line bg-surface p-1.5 text-mute hover:border-accent hover:text-accent"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface p-5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-semibold text-ink">
            Response Preview: <code>{selectedPath}</code>
          </span>
          {statusCode !== null && (
            <span className="rounded-full bg-chip px-2.5 py-0.5 font-semibold text-accent">
              HTTP {statusCode}
            </span>
          )}
        </div>
        <pre className="max-h-[420px] overflow-auto rounded-lg border border-line bg-canvas p-4 text-xs text-ink">
          {loading
            ? "Fetching live response..."
            : responseBody || 'Click "Try Live" on any endpoint above to inspect the live JSON payload.'}
        </pre>
      </div>
    </div>
  );
}
