import type { Metadata } from "next";

import { DashboardBody } from "@/components/dashboard/dashboard-body";
import { YearBar } from "@/components/year-bar";
import { currentYear, weekOfYear, weeksInYear } from "@/lib/dates";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Dashboard" };

/** The year bar reads from the clock. */
export const revalidate = 3600;

export default async function DashboardPage() {
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;

  const year = currentYear();
  const week = weekOfYear();
  const weeks = weeksInYear(year);

  return (
    <div className="blueprint-grid min-h-full">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <p className="label-technical mb-2">
          {user?.email ?? "Local draft — data saved in this browser"}
        </p>
        <h1 className="display draft-in text-[clamp(2rem,4.5vw,3.25rem)] text-ink">
          This year at a glance
        </h1>
        <p className="prose-serif mt-3 max-w-2xl text-[1rem] text-moss">
          Eleven methods in five layers. Active methods surface here — the
          moment that matters this week, and how the year is shaping up.
        </p>

        {/* Same mark as the landing page: where you are standing right now. */}
        <div className="slab mt-8 p-5 sm:p-6">
          <YearBar year={year} week={week} weeks={weeks} />
        </div>

        <div className="mt-10">
          <DashboardBody />
        </div>
      </div>
    </div>
  );
}
