import Link from "next/link";

import { AppNav } from "@/components/app-nav";

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 bg-field/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5 sm:px-6">
          <Link
            href="/app/dashboard"
            className="group hidden shrink-0 sm:block"
            aria-label="Blueprint dashboard"
          >
            <span className="display block text-[0.9375rem] uppercase tracking-[0.02em] text-ink">
              Blueprint
            </span>
            <span className="mt-0.5 block h-[3px] w-full bg-hivis transition-colors group-hover:bg-bedrock" />
          </Link>
          <div className="relative min-w-0 flex-1">
            <AppNav />
            {/* The strip scrolls; fade its edge so that reads as scrollable. */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-field to-transparent"
            />
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
