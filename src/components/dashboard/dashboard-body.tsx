"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { hasData } from "@/lib/dashboard/module-stats";
import { useAllModuleData } from "@/lib/dashboard/use-all-data";
import { currentYear } from "@/lib/dates";
import { METHODS } from "@/lib/methods";
import { NotYetActiveBand } from "./not-yet-active-band";
import { ThisWeekBand } from "./this-week-band";
import { YearSoFarBand } from "./year-so-far-band";

export function DashboardBody() {
  const data = useAllModuleData();
  const [year, setYear] = useState(currentYear());
  const thisYear = currentYear();

  const { active, inactive } = useMemo(() => {
    const activeSet = new Set(data.activeSlugs);
    const active = METHODS.filter(
      (m) => activeSet.has(m.slug) || hasData(m.slug, data),
    );
    const activeSlugs = new Set(active.map((m) => m.slug));
    const inactive = METHODS.filter((m) => !activeSlugs.has(m.slug));
    return { active, inactive };
  }, [data]);

  if (!data.ready) {
    return <p className="label-technical">Loading your year…</p>;
  }

  if (active.length === 0) {
    return (
      <div>
        <h2 className="label-technical">No modules active yet</h2>
        <p className="prose-serif mt-2 max-w-lg text-[0.9375rem] text-moss">
          Pick your stack — activate as many or as few methods as you want.
          You can always add more later.
        </p>
        <div className="mt-6">
          <NotYetActiveBand methods={inactive} showHeading={false} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="ghost"
          aria-label="Previous year"
          onClick={() => setYear((y) => y - 1)}
        >
          ‹
        </Button>
        <span className="label-technical">Viewing {year}</span>
        <Button
          size="sm"
          variant="ghost"
          aria-label="Next year"
          onClick={() => setYear((y) => y + 1)}
        >
          ›
        </Button>
        {year !== thisYear && (
          <Button size="sm" variant="ghost" onClick={() => setYear(thisYear)}>
            Jump to current year
          </Button>
        )}
      </div>

      <ThisWeekBand methods={active} data={data} />
      <YearSoFarBand methods={active} data={data} year={year} />
      <NotYetActiveBand methods={inactive} />
    </div>
  );
}
