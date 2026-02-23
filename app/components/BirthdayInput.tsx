"use client";

import { useId } from "react";

type BirthdayInputProps = {
  value: string;
  max: string;
  isPending?: boolean;
  error?: string | null;
  hasTimeline: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export function BirthdayInput({
  value,
  max,
  isPending = false,
  error,
  hasTimeline,
  onChange,
  onSubmit,
}: BirthdayInputProps) {
  const inputId = useId();
  const errorId = useId();

  return (
    <form
      className="grid gap-3 sm:grid-cols-[1fr_auto]"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="space-y-2">
        <label
          htmlFor={inputId}
          className="block text-xs font-medium uppercase tracking-[0.22em] text-[var(--muted)]"
        >
          Date of Birth
        </label>
        <input
          id={inputId}
          type="date"
          value={value}
          max={max}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--surface-strong)] px-4 text-sm text-[var(--foreground)] shadow-sm outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--border-strong)] focus:ring-2 focus:ring-[var(--focus-ring)]"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          required
        />
        {error ? (
          <p id={errorId} className="text-sm text-[var(--danger)]">
            {error}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="h-12 rounded-xl border border-transparent bg-[var(--foreground)] px-5 text-sm font-medium text-[var(--background)] shadow-sm transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)] disabled:cursor-not-allowed disabled:opacity-60 sm:self-end"
        disabled={!value || isPending}
      >
        {hasTimeline ? "Update timeline" : "See timeline"}
      </button>
    </form>
  );
}
