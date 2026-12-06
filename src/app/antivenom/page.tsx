import { getAllRegions } from "@/data/species";
import { buildAntivenomMatrix } from "@/lib/matrices";
import { AntivenomMatrixClient } from "@/components/AntivenomMatrixClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Antivenom Cross-Reactivity Matrix | Venom Knowledge Search",
  description:
    "Explore neutralization efficacy, cross-reactivity, and regional coverage gaps across antivenoms and medically important snake species.",
};

export default function AntivenomPage() {
  const { entries, products } = buildAntivenomMatrix();
  const allRegions = getAllRegions();

  return (
    <AntivenomMatrixClient
      entries={entries}
      products={products}
      allRegions={allRegions}
    />
  );
}
