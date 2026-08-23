"use client";

import { useState } from "react";

import { YearBar } from "@/components/year-bar";
import { cn } from "@/lib/utils";

/**
 * The hero's product demo — three real screens' worth of UI, with sample
 * data, in a tabbed frame. People buy what they can see: this is the actual
 * design system the app is built from, not an illustration of it.
 */
const TABS = ["Dashboard", "Habits", "Review"] as const;
type Tab = (typeof TABS)[number];

function MiniCard({
  title,
  line,
  flag,
}: {
  title: string;
  line: string;
  flag?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-lg bg-paper p-3">
      {flag && (
        <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-turquoise" />
      )}
      <p className="label-technical truncate">{title}</p>
      <p className="measure mt-1 truncate text-[0.8125rem] font-semibold text-ink">
        {line}
      </p>
    </div>
  );
}

function DashboardPanel({
  year,
  week,
  weeks,
}: {
  year: number;
  week: number;
  weeks: number;
}) {
  return (
    <div className="space-y-4">
      <YearBar year={year} week={week} weeks={weeks} />
      <div>
        <p className="label-technical mb-2">This week</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <MiniCard title="Misogi" line="D-45 · Swim the lake" flag />
          <MiniCard title="Habits" line="5/7 · Morning pages" />
          <MiniCard title="Deep Work" line="3 blocks planned" />
        </div>
      </div>
    </div>
  );
}

function HabitsPanel() {
  const cols: Array<[string, string[]]> = [
    ["Backlog", ["Stretch 10 min", "Read before bed"]],
    ["Installing", ["Morning pages"]],
    ["Automatic", ["Daily walk"]],
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {cols.map(([name, items]) => (
          <div key={name} className="rounded-lg bg-paper p-3">
            <p className="label-technical mb-2">{name}</p>
            <ul className="space-y-1.5">
              {items.map((h) => (
                <li
                  key={h}
                  className="truncate rounded-md bg-slab px-2 py-1.5 text-xs font-medium text-ink shadow-[0_1px_2px_rgba(11,19,43,0.06)]"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="rounded-lg bg-paper p-3">
        <p className="label-technical">Weekly review</p>
        <p className="mt-1 text-[0.8125rem] text-taupe">
          Morning pages happened <span className="font-semibold text-ink">5 of 7</span>{" "}
          days. One adjustment: move it before coffee, not after.
        </p>
      </div>
    </div>
  );
}

function ReviewPanel() {
  const rows: Array<[string, string]> = [
    ["Objective", "Ship the first paid version — 68%"],
    ["Habits", "1 installed, 1 still installing"],
    ["Deep work", "41 focused hours this quarter"],
    ["Misogi", "Committed · event in 45 days"],
  ];
  return (
    <div className="space-y-2">
      <p className="label-technical">Q3 snapshot — pulled from every module</p>
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="flex items-baseline justify-between gap-3 rounded-lg bg-paper px-3 py-2.5"
        >
          <span className="text-xs font-semibold text-taupe">{k}</span>
          <span className="measure truncate text-[0.8125rem] text-ink">{v}</span>
        </div>
      ))}
      <div className="rounded-lg bg-mint/40 px-3 py-2.5">
        <p className="text-[0.8125rem] text-ink">
          <span className="font-semibold">Feed-forward:</span> next quarter,
          fewer objectives — the one that mattered got 80% of the hours.
        </p>
      </div>
    </div>
  );
}

export function LandingDemo({
  year,
  week,
  weeks,
}: {
  year: number;
  week: number;
  weeks: number;
}) {
  const [tab, setTab] = useState<Tab>("Dashboard");

  return (
    <div className="slab overflow-hidden">
      {/* Browser-style chrome */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-paper-deep" />
          <i className="size-2.5 rounded-full bg-paper-deep" />
          <i className="size-2.5 rounded-full bg-paper-deep" />
        </span>
        <div
          role="tablist"
          aria-label="Product preview screens"
          className="ml-2 flex gap-1"
        >
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                tab === t
                  ? "bg-accent text-white"
                  : "text-taupe hover:bg-secondary hover:text-ink",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <span className="measure ml-auto hidden text-[0.625rem] uppercase tracking-[0.1em] text-taupe-faint sm:block">
          Sample data
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {tab === "Dashboard" && (
          <DashboardPanel year={year} week={week} weeks={weeks} />
        )}
        {tab === "Habits" && <HabitsPanel />}
        {tab === "Review" && <ReviewPanel />}
      </div>
    </div>
  );
}
