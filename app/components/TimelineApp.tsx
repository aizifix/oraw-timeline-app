"use client";

import { useDeferredValue, useState, useTransition } from "react";
import Link from "next/link";

import { BirthdayInput } from "@/app/components/BirthdayInput";
import { FilterBar } from "@/app/components/FilterBar";
import { HeatmapGrid } from "@/app/components/HeatmapGrid";
import { HeatmapSkeleton, StatsBarSkeleton } from "@/app/components/HeatmapSkeleton";
import { StatsBar } from "@/app/components/StatsBar";
import { ThemeToggle } from "@/app/components/ThemeToggle";
import {
  buildGridCells,
  getAgeBreakdown,
  getLifeCompletionPercent,
  isFutureBirthday,
  parseBirthdayInput,
  sumProgress,
  toDateInputValue,
  type TimeScale,
} from "@/app/lib/timeline";

export function TimelineApp() {
  const [draftBirthday, setDraftBirthday] = useState("");
  const [committedBirthday, setCommittedBirthday] = useState<string | null>(null);
  const [scale, setScale] = useState<TimeScale>("years");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const deferredScale = useDeferredValue(scale);
  const now = new Date();
  const maxBirthday = toDateInputValue(now);
  const birthDate = committedBirthday ? parseBirthdayInput(committedBirthday) : null;

  const cells = birthDate ? buildGridCells(birthDate, deferredScale, now) : [];

  const livedUnits = cells.length > 0 ? sumProgress(cells) : 0;
  const age = birthDate ? getAgeBreakdown(birthDate, now) : null;
  const percentComplete = birthDate ? getLifeCompletionPercent(birthDate, now) : 0;
  const hasTimeline = Boolean(birthDate);
  const gridPending = isPending || deferredScale !== scale;

  const handleSubmit = () => {
    const parsed = parseBirthdayInput(draftBirthday);

    if (!parsed) {
      setError("Enter a valid date.");
      return;
    }

    if (isFutureBirthday(parsed, now)) {
      setError("Birthday cannot be in the future.");
      return;
    }

    setError(null);

    startTransition(() => {
      setCommittedBirthday(draftBirthday);
    });
  };

  const handleScaleChange = (nextScale: TimeScale) => {
    if (nextScale === scale) {
      return;
    }

    setScale(nextScale);
  };

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 sm:py-8">
      <main className="mx-auto w-full max-w-[46rem]">
        <section className="relative overflow-hidden rounded-[1.4rem] border border-[var(--border-soft)] bg-[var(--page-surface)] p-5 shadow-[0_18px_60px_-32px_rgba(0,0,0,0.35)] backdrop-blur sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(circle at 10% 10%, var(--bg-glow) 0%, transparent 48%), radial-gradient(circle at 95% 0%, var(--bg-glow-2) 0%, transparent 42%)",
            }}
          />

          <div className="relative space-y-6">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <Link
                  href="/"
                  className="mt-1.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--surface)] text-[var(--foreground)] transition hover:scale-[1.03] hover:border-[var(--border-strong)]"
                  aria-label="Back to home"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m12 19-7-7 7-7" />
                    <path d="M19 12H5" />
                  </svg>
                </Link>
                <div className="space-y-3">
                  <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--muted)]">
                    Timeline · Life Heatmap
                  </p>
                  <div className="space-y-2">
                    <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                      A life, seen as a grid of time.
                    </h1>
                    <p className="max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base">
                      Enter your birthday to visualize the available time you have to locked in and make better decisions
                    </p>
                  </div>
                </div>
              </div>

              <ThemeToggle className="shrink-0 self-start" />
            </header>

            <BirthdayInput
              value={draftBirthday}
              max={maxBirthday}
              isPending={isPending}
              error={error}
              hasTimeline={hasTimeline}
              onChange={(nextValue) => {
                setDraftBirthday(nextValue);
                if (error) {
                  setError(null);
                }
              }}
              onSubmit={handleSubmit}
            />

            <FilterBar
              value={scale}
              pending={gridPending}
              disabled={!hasTimeline}
              onChange={handleScaleChange}
            />

            {gridPending ? (
              <>
                <HeatmapSkeleton scale={deferredScale} />
                <StatsBarSkeleton />
              </>
            ) : (
              <>
                <HeatmapGrid cells={cells} scale={deferredScale} hasTimeline={hasTimeline} />

                {age ? (
                  <StatsBar
                    age={age}
                    percentComplete={percentComplete}
                    livedUnits={livedUnits}
                    totalUnits={cells.length}
                    scale={deferredScale}
                  />
                ) : null}
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
