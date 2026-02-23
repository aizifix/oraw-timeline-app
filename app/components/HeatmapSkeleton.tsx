"use client";

import type { TimeScale } from "@/app/lib/timeline";

type SkeletonProps = {
  scale: TimeScale;
};

function getGridColumns(scale: TimeScale) {
  return scale === "months" ? 40 : 20;
}

function getCellCount(scale: TimeScale) {
  return scale === "months" ? 1200 : 100;
}

export function HeatmapSkeleton({ scale }: SkeletonProps) {
  const columns = getGridColumns(scale);
  const cellCount = getCellCount(scale);

  return (
    <div className="animate-pulse">
      <div className="mx-auto grid gap-1.5 sm:gap-2" style={{
        width: scale === "months" ? "min(100%, 42rem)" : "min(100%, 40rem)",
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      }}>
        {Array.from({ length: cellCount }).map((_, i) => (
          <div
            key={i}
            className="aspect-square rounded-[3px] bg-[var(--square-empty)]"
          />
        ))}
      </div>
    </div>
  );
}

export function StatsBarSkeleton() {
  return (
    <div className="grid gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-4 sm:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="space-y-3">
          <div className="h-3 w-16 rounded bg-[var(--square-empty)]" />
          <div className="h-8 w-24 rounded bg-[var(--square-empty)]" />
          <div className="h-3 w-20 rounded bg-[var(--square-empty)]" />
        </div>
      ))}
    </div>
  );
}
