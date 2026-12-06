import { SPECIES_DB } from "@/data/species";
import { CompareClient } from "@/components/CompareClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare Species | Venom Knowledge Search",
  description:
    "Side-by-side comparison of snake venom composition, toxin families, distribution, and antivenom performance.",
};

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string }>;
}) {
  const { ids } = await searchParams;
  const initialIds = ids
    ? ids
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean)
    : [];

  return <CompareClient speciesList={SPECIES_DB} initialIds={initialIds} />;
}
