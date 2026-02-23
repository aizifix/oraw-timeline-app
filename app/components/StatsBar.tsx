"use client";

import { useEffect, useRef, useState } from "react";

import type { AgeBreakdown, TimeScale } from "@/app/lib/timeline";
import { getScaleOptionByValue } from "@/app/lib/timeline";

type StatsBarProps = {
  age: AgeBreakdown;
  percentComplete: number;
  livedUnits: number;
  totalUnits: number;
  scale: TimeScale;
};

const oneDecimalFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mediaQuery.matches);

    onChange();
    mediaQuery.addEventListener("change", onChange);

    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

function useAnimatedNumber(target: number, duration = 480) {
  const [value, setValue] = useState(target);
  const reducedMotion = usePrefersReducedMotion();
  const previousValueRef = useRef(target);

  useEffect(() => {
    const from = previousValueRef.current;
    previousValueRef.current = target;

    if (reducedMotion) {
      const frame = window.requestAnimationFrame(() => {
        setValue(target);
      });

      return () => window.cancelAnimationFrame(frame);
    }

    const delta = target - from;

    if (Math.abs(delta) < 0.0001) {
      const frame = window.requestAnimationFrame(() => {
        setValue(target);
      });

      return () => window.cancelAnimationFrame(frame);
    }

    let frame = 0;
    const startedAt = performance.now();

    const step = (timestamp: number) => {
      const progress = Math.min(1, (timestamp - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = from + delta * eased;

      setValue(nextValue);

      if (progress < 1) {
        frame = window.requestAnimationFrame(step);
        return;
      }

      setValue(target);
    };

    frame = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(frame);
  }, [duration, reducedMotion, target]);

  return value;
}

function AnimatedNumber({
  value,
  format,
}: {
  value: number;
  format: (value: number) => string;
}) {
  const animated = useAnimatedNumber(value);
  return <span>{format(animated)}</span>;
}

export function StatsBar({
  age,
  percentComplete,
  livedUnits,
  totalUnits,
  scale,
}: StatsBarProps) {
  const scaleOption = getScaleOptionByValue(scale);
  const unitsFormatter = oneDecimalFormatter;

  return (
    <section
      aria-label="Timeline statistics"
      className="grid gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-4 shadow-sm sm:grid-cols-3"
    >
      <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--surface-strong)] p-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Age</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {age.years}y {age.months}m
        </p>
        <p className="mt-1 text-xs text-[var(--muted)]">Calendar age</p>
      </div>

      <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--surface-strong)] p-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
          {scaleOption.shortLabel} squares
        </p>
        <p className="mt-1 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          <AnimatedNumber value={livedUnits} format={(value) => unitsFormatter.format(value)} />
          <span className="px-1 text-[var(--muted)]">/</span>
          <span>{totalUnits}</span>
        </p>
        <p className="mt-1 text-xs text-[var(--muted)]">Including the in-progress square</p>
      </div>

      <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--surface-strong)] p-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Life complete</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          <AnimatedNumber
            value={percentComplete * 100}
            format={(value) => `${oneDecimalFormatter.format(value)}%`}
          />
        </p>
        <p className="mt-1 text-xs text-[var(--muted)]">Assumes a 100-year lifespan</p>
      </div>
    </section>
  );
}
