import { ApiDocsClient } from "@/components/ApiDocsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "REST API Explorer | Venom Knowledge Search",
  description:
    "Interactive REST API explorer for Venom Knowledge Search endpoints.",
};

export default function ApiDocsPage() {
  return <ApiDocsClient />;
}
