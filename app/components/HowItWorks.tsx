"use client";

import { Fragment } from "react";

import { ScrollFadeIn } from "./ScrollAnimation";

const STEPS = [
  {
    number: "01",
    title: "Enter your birthday",
    description: "Enter your date of birth to generate your 100-year timeline.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Choose your view",
    description: "Switch between months or years to view your life at different scales.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "See your life filled",
    description: "Your past time fills the grid so you can instantly see where you are.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7.2 7.2 0 0 0 9.8 9.8Z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Gain perspective",
    description: "Use the timeline to make clearer choices about the time ahead.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </svg>
    ),
  },
] as const;

type Step = (typeof STEPS)[number];

function StepCard({ step, compact = false }: { step: Step; compact?: boolean }) {
  return (
    <div
      className={`group relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--page-surface)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-xl ${
        compact ? "min-h-[15.5rem] p-4 xl:min-h-[16rem] xl:p-5" : "p-6"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--surface)]/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col items-center text-center">
        <div
          className={`flex shrink-0 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--surface)] text-[var(--foreground)] shadow-sm ${
            compact ? "mb-3 h-12 w-12" : "mb-4 h-14 w-14"
          }`}
        >
          {step.icon}
        </div>

        <div className="w-full">
          <div
            className={`inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--surface)] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)] ${
              compact ? "mb-2" : "mb-4"
            }`}
          >
            <span>Step {step.number}</span>
          </div>

          <h3
            className={`font-semibold text-[var(--foreground)] ${
              compact ? "mb-2 text-base leading-tight xl:text-lg" : "mb-2 text-lg xl:text-xl"
            }`}
          >
            {step.title}
          </h3>

          <p
            className={`text-[var(--muted)] ${
              compact ? "mx-auto max-w-[24ch] text-sm leading-relaxed" : "text-sm leading-relaxed xl:text-base"
            }`}
          >
            {step.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function ConnectorCurve() {
  return (
    <div aria-hidden="true" className="flex h-14 w-full items-start justify-center">
      <svg viewBox="0 0 72 48" className="h-full w-full overflow-visible" fill="none">
        <path d="M4 36 C 18 10, 54 10, 68 36" pathLength={100} className="flow-connector-base" />
        <path d="M4 36 C 18 10, 54 10, 68 36" pathLength={100} className="flow-connector-run" />
        <path
          d="M4 36 C 18 10, 54 10, 68 36"
          pathLength={100}
          className="flow-connector-run-secondary"
        />
      </svg>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-[var(--surface)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <ScrollFadeIn className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
            How it works
          </h2>
          <p className="text-lg text-[var(--muted)]">
            Four simple steps to visualize your entire life timeline
          </p>
        </ScrollFadeIn>

        <div className="mx-auto max-w-3xl space-y-4 lg:hidden">
          {STEPS.map((step, index) => (
            <Fragment key={step.number}>
              <ScrollFadeIn delay={index * 120}>
                <StepCard step={step} />
              </ScrollFadeIn>

              {index < STEPS.length - 1 ? (
                <ScrollFadeIn delay={index * 120 + 60} className="flex justify-center">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 64"
                    className="h-12 w-8 overflow-visible"
                    fill="none"
                  >
                    <path
                      d="M20 4 C 20 28, 20 36, 20 60"
                      pathLength={100}
                      className="flow-connector-base"
                    />
                    <path
                      d="M20 4 C 20 28, 20 36, 20 60"
                      pathLength={100}
                      className="flow-connector-run"
                    />
                    <path
                      d="M20 4 C 20 28, 20 36, 20 60"
                      pathLength={100}
                      className="flow-connector-run-secondary"
                    />
                  </svg>
                </ScrollFadeIn>
              ) : null}
            </Fragment>
          ))}
        </div>

        <div className="hidden lg:block">
          <div className="mx-auto max-w-7xl pb-2">
            <div className="grid grid-cols-[minmax(0,1fr)_3.25rem_minmax(0,1fr)_3.25rem_minmax(0,1fr)_3.25rem_minmax(0,1fr)] items-stretch gap-x-2 xl:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)_4rem_minmax(0,1fr)_4rem_minmax(0,1fr)] xl:gap-x-3">
              {STEPS.map((step, index) => (
                <Fragment key={step.number}>
                  <ScrollFadeIn delay={index * 120} className="min-w-0 h-full">
                    <div className="h-full pt-6">
                      <StepCard step={step} compact />
                    </div>
                  </ScrollFadeIn>

                  {index < STEPS.length - 1 ? (
                    <ScrollFadeIn delay={index * 120 + 80} className="min-w-0 self-start">
                      <div className="pt-3">
                        <ConnectorCurve />
                      </div>
                    </ScrollFadeIn>
                  ) : null}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
