"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FlaskConical, Moon, Sun, ShieldAlert, Globe2, GitCompare, Code2, Search } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Search", icon: Search },
  { href: "/antivenom", label: "Antivenom Matrix", icon: ShieldAlert },
  { href: "/regions", label: "Regional Matrix", icon: Globe2 },
  { href: "/compare", label: "Compare", icon: GitCompare },
  { href: "/api-docs", label: "API", icon: Code2 },
];

export function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem("vks-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("vks-theme", next ? "dark" : "light");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-ink">
            <FlaskConical className="h-5 w-5" />
          </span>
          <div>
            <div className="text-base font-bold leading-tight">Venom Knowledge Search</div>
            <div className="text-xs text-mute">Curated Venomics &amp; Antivenom Atlas</div>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-1.5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/" || pathname.startsWith("/species")
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-accent text-accent-ink"
                    : "bg-chip text-ink hover:border-accent"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-accent"
          >
            {mounted ? (
              dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
