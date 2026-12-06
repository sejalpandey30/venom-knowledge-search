import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, GitCompare } from "lucide-react";
import type { Metadata } from "next";
import { SPECIES_DB, getSpeciesById } from "@/data/species";
import { SpeciesDetailPanel } from "@/components/SpeciesDetailPanel";

export function generateStaticParams() {
  return SPECIES_DB.map((species) => ({ id: species.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const species = getSpeciesById(id);
  if (!species) {
    return { title: "Species Not Found | Venom Knowledge Search" };
  }
  return {
    title: `${species.name} (${species.common}) | Venom Knowledge Search`,
    description:
      species.summary ??
      `Venom composition, distribution, antivenom data, and literature for ${species.name}.`,
  };
}

export default async function SpeciesDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const species = getSpeciesById(id);

  if (!species) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Venom Knowledge Search</span>
        </Link>

        <Link
          href={`/compare?ids=${species.id}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-accent"
        >
          <GitCompare className="h-3.5 w-3.5 text-accent" />
          <span>Compare with another species</span>
        </Link>
      </div>

      <SpeciesDetailPanel species={species} showPermalink={false} />
    </div>
  );
}
