import Link from "next/link";

import { Wordmark } from "@/components/brand-mark";

/** The footer is the page's footing: the one full-bleed oxblood mass. */
export function SiteFooter() {
  return (
    <footer className="mt-16 bg-oxblood text-[#eaf0f6]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-[1fr_auto]">
          <div>
            <Wordmark markSize={30} text="text-[2rem]" />
            <p className="prose-serif mt-5 max-w-sm text-[1.0625rem] text-[#eaf0f6]/70">
              Five layers, one year. Every claim names its source, and says
              where the evidence runs thin.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <nav className="flex flex-col gap-3 text-sm">
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#eaf0f6]/50">
                The system
              </p>
              <Link href="/methods" className="text-[#eaf0f6]/85 hover:text-accent-bright">
                Methods &amp; sources
              </Link>
              <Link href="/pricing" className="text-[#eaf0f6]/85 hover:text-accent-bright">
                Pricing
              </Link>
              <Link href="/login" className="text-[#eaf0f6]/85 hover:text-accent-bright">
                Log in
              </Link>
            </nav>
            <nav className="flex flex-col gap-3 text-sm">
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#eaf0f6]/50">
                Companions
              </p>
              <a href="#pdf-coming-soon" className="text-[#eaf0f6]/85 hover:text-accent-bright">
                Printable planner
              </a>
              <a href="#notion-coming-soon" className="text-[#eaf0f6]/85 hover:text-accent-bright">
                Use it in Notion
              </a>
            </nav>
          </div>
        </div>

        <p className="mt-12 border-t border-[#eaf0f6]/12 pt-6 text-xs text-[#eaf0f6]/50">
          Blueprint — a year built to hold.
        </p>
      </div>
    </footer>
  );
}
