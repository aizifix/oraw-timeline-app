"use client";

import { useState } from "react";

export function BetaBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  return (
    <div className="relative overflow-hidden bg-[var(--surface)] border-b border-[var(--border-soft)]">
      <div className="mx-auto max-w-7xl px-4 py-2.5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-center text-sm text-[var(--muted)]">
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-[var(--square-fill)] px-2 py-0.5 text-xs font-medium text-[var(--background)]">
                Beta
              </span>
              We&apos;re still in beta and making improvements soon.
            </span>
          </p>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="shrink-0 rounded-full p-1 text-[var(--muted)] hover:bg-[var(--surface-strong)] hover:text-[var(--foreground)]"
            aria-label="Dismiss"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
