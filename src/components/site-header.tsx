import Link from "next/link";

import { Wordmark } from "@/components/brand-mark";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/methods", label: "Methods" },
  { href: "/pricing", label: "Pricing" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link
          href="/"
          className="shrink-0 text-ink transition-colors hover:text-accent"
          aria-label="Blueprint, home"
        >
          <Wordmark />
        </Link>

        <nav className="flex items-center gap-0.5 sm:gap-2">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-sm px-2 py-2 text-sm font-medium text-taupe transition-colors hover:bg-secondary hover:text-ink sm:px-3"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="whitespace-nowrap rounded-sm px-2 py-2 text-sm font-medium text-taupe transition-colors hover:bg-secondary hover:text-ink sm:px-3"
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
