import Link from "next/link";

import { AppNav } from "@/components/app-nav";
import { Wordmark } from "@/components/brand-mark";

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 bg-field/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5 sm:px-6">
          <Link
            href="/app/dashboard"
            className="hidden shrink-0 text-ink transition-colors hover:text-accent sm:block"
            aria-label="Blueprint dashboard"
          >
            <Wordmark markSize={19} text="text-[1.0625rem]" />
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
