import Link from "next/link";

/**
 * The footer is the page's footing: the one full-bleed heavy mass on every
 * public page, carrying the weight of everything above it.
 */
export function SiteFooter() {
  return (
    <footer className="mt-16 bg-bedrock text-[#f2f4ef]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-[1fr_auto]">
          <div>
            <p className="display text-2xl uppercase tracking-[0.02em]">
              Blueprint
            </p>
            <span className="mt-1 block h-[3px] w-24 bg-hivis" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#f2f4ef]/70">
              Five layers, one year. Every claim names its source, and says
              where the evidence runs thin.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <nav className="flex flex-col gap-3 text-sm">
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#f2f4ef]/55 [font-stretch:88%]">
                The system
              </p>
              <Link href="/methods" className="text-[#f2f4ef]/85 hover:text-hivis">
                Methods &amp; sources
              </Link>
              <Link href="/pricing" className="text-[#f2f4ef]/85 hover:text-hivis">
                Pricing
              </Link>
              <Link href="/login" className="text-[#f2f4ef]/85 hover:text-hivis">
                Log in
              </Link>
            </nav>
            <nav className="flex flex-col gap-3 text-sm">
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#f2f4ef]/55 [font-stretch:88%]">
                Companions
              </p>
              <a
                href="#pdf-coming-soon"
                className="text-[#f2f4ef]/85 hover:text-hivis"
              >
                Printable planner
              </a>
              <a
                href="#notion-coming-soon"
                className="text-[#f2f4ef]/85 hover:text-hivis"
              >
                Use it in Notion
              </a>
            </nav>
          </div>
        </div>

        <p className="mt-12 border-t border-[#f2f4ef]/12 pt-6 text-xs text-[#f2f4ef]/50">
          Blueprint — a year built to hold.
        </p>
      </div>
    </footer>
  );
}
