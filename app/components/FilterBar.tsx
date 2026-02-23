"use client";

import type { TimeScale } from "@/app/lib/timeline";
import { SCALE_OPTIONS } from "@/app/lib/timeline";

type FilterBarProps = {
  value: TimeScale;
  disabled?: boolean;
  pending?: boolean;
  onChange: (value: TimeScale) => void;
};

export function FilterBar({
  value,
  disabled = false,
  pending = false,
  onChange,
}: FilterBarProps) {
  return (
    <section aria-label="Time scale" className="space-y-2">
      <div
        className="grid gap-2 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-2 shadow-sm sm:grid-cols-2"
        role="tablist"
        aria-label="Timeline scale"
      >
        {SCALE_OPTIONS.map((option) => {
          const active = option.value === value;

          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(option.value)}
              disabled={disabled}
              className={`min-h-11 rounded-xl border px-3 py-2 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)] ${
                active
                  ? "border-[var(--border-strong)] bg-[var(--surface-strong)] text-[var(--foreground)] shadow-sm"
                  : "border-transparent bg-transparent text-[var(--muted)] hover:border-[var(--border-soft)] hover:text-[var(--foreground)]"
              } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
            >
              <span className="block text-sm font-medium">{option.label}</span>
              <span className="block text-xs tracking-wide opacity-80">
                {option.description}
              </span>
            </button>
          );
        })}
      </div>
      <p className="min-h-5 text-xs tracking-wide text-[var(--muted)]">
        {pending ? "Updating grid..." : "Each square represents the selected time unit."}
      </p>
    </section>
  );
}
