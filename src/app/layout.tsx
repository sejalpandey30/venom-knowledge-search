import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Venom Knowledge Search | Venomics, Antivenom & Regional Atlas",
  description:
    "Searchable scientific knowledge base for medically important venomous snake species, toxin families, antivenom cross-reactivity, and peer-reviewed venomics literature.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-canvas text-ink">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-14">
          {children}
        </main>
        <footer className="border-t border-line bg-surface py-4 text-xs text-mute">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4">
            <span>
              Venom Knowledge Search — 20 verified medically important snake species linked to primary literature.
            </span>
            <span>
              For scientific research &amp; educational reference; always consult clinical toxicology guidelines for patient care.
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
