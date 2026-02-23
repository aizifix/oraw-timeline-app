"use client";

import type { CSSProperties } from "react";

import type { GridCell, TimeScale } from "@/app/lib/timeline";
import { getScaleOptionByValue } from "@/app/lib/timeline";

const PREVIEW_CELL_COUNT = 100;
const PREVIEW_CELLS: readonly Pick<GridCell, "index" | "progress" | "label">[] = Array.from(
  { length: PREVIEW_CELL_COUNT },
  (_, index) => ({
    index,
    progress: 0,
    label: `Year ${index + 1}`,
  }),
);

type HeatmapGridProps = {
  cells: readonly GridCell[];
  scale: TimeScale;
  hasTimeline: boolean;
};

function getGridWrapperWidth(scale: TimeScale) {
  if (scale === "months") {
    return "min(100%, 42rem)";
  }

  return "min(100%, 40rem)";
}

function getGridGapClass(scale: TimeScale) {
  if (scale === "months") {
    return "gap-1 sm:gap-1.5";
  }

  return "gap-1.5 sm:gap-2";
}

function getCellRadiusClass(scale: TimeScale) {
  if (scale === "months") {
    return "rounded-[3px]";
  }

  return "rounded-[6px]";
}

function getCellState(progress: number) {
  if (progress >= 0.999) {
    return "lived";
  }

  if (progress > 0) {
    return "current";
  }

  return "remaining";
}

export function HeatmapGrid({ cells, scale, hasTimeline }: HeatmapGridProps) {
  const resolvedScale: TimeScale = hasTimeline ? scale : "years";
  const option = getScaleOptionByValue(resolvedScale);
  const visibleCells = hasTimeline ? cells : PREVIEW_CELLS;

  const gridStyle: CSSProperties = {
    width: getGridWrapperWidth(resolvedScale),
    gridTemplateColumns: `repeat(${option.columns}, minmax(0, 1fr))`,
  };

  return (
    <section
      aria-label={hasTimeline ? `${option.label} heatmap` : "Timeline heatmap preview"}
      className="space-y-3"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
          {option.label} {hasTimeline ? "view" : "preview"}
        </p>
        <p className="text-xs text-[var(--muted)]">
          {visibleCells.length} {visibleCells.length === 1 ? "square" : "squares"}
        </p>
      </div>

      <div
        className={`mx-auto grid ${getGridGapClass(resolvedScale)} transition-[grid-template-columns,width] duration-300 ease-out`}
        style={gridStyle}
      >
        {visibleCells.map((cell) => {
          const state = getCellState(cell.progress);
          const fillWidth = `${Math.max(0, Math.min(100, cell.progress * 100))}%`;
          const cellDelayMs =
            Math.min(cell.index, resolvedScale === "months" ? 72 : 40) *
            (resolvedScale === "months" ? 4 : 8);
          const fillDelayMs =
            hasTimeline && cell.progress > 0
              ? Math.min(cell.index, resolvedScale === "months" ? 84 : 99) *
                (resolvedScale === "months" ? 2 : 7)
              : 0;

          return (
            <div
              key={`${resolvedScale}-${cell.index}`}
              title={cell.label}
              aria-hidden="true"
              data-state={state}
              className={`heatmap-cell ${getCellRadiusClass(resolvedScale)} relative aspect-square overflow-hidden border border-[var(--square-border)] bg-[var(--square-empty)] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] transition duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.04] hover:border-[var(--border-strong)] data-[state=lived]:border-transparent data-[state=current]:border-[var(--border-strong)]`}
              style={{
                animationDelay: `${cellDelayMs}ms`,
              }}
            >
              <span
                className="pointer-events-none absolute inset-y-0 left-0 rounded-[inherit] bg-[linear-gradient(135deg,var(--square-fill)_0%,var(--square-fill-soft)_100%)] transition-[width,opacity] duration-300 ease-out"
                style={{
                  width: fillWidth,
                  transitionDelay: `${fillDelayMs}ms`,
                }}
              />
            </div>
          );
        })}
      </div>

      {!hasTimeline ? (
        <p className="text-center text-xs text-[var(--muted)]">
          Enter your birthday to fill the 100-square preview.
        </p>
      ) : null}
    </section>
  );
}
