import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/methods", label: "Methods" },
  { href: "/pricing", label: "Pricing" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-field/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="group shrink-0" aria-label="Blueprint, home">
          <span className="display block text-[1.0625rem] uppercase tracking-[0.02em] text-ink">
            Blueprint
          </span>
          {/* A footing under the wordmark — the mark sits on something. */}
          <span className="mt-0.5 block h-[3px] w-full bg-hivis transition-colors group-hover:bg-bedrock" />
        </Link>

        <nav className="flex items-center gap-0.5 sm:gap-2">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-sm px-2 py-2 text-sm font-medium text-moss transition-colors hover:bg-secondary hover:text-ink sm:px-3"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="whitespace-nowrap rounded-sm px-2 py-2 text-sm font-medium text-moss transition-colors hover:bg-secondary hover:text-ink sm:px-3"
          >
            Log in
          </Link>
          <Link
            href="/app/dashboard"
            className={cn(
              buttonVariants({ variant: "accent", size: "sm" }),
              "ml-1 hidden sm:inline-flex",
            )}
          >
            Start your year
          </Link>
        </nav>
      </div>
    </header>
  );
}
