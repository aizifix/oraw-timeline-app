import { ScrollFadeIn, ScrollSlideLeft, ScrollSlideRight } from "./ScrollAnimation";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <ScrollFadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
            About oraw
          </h2>
          <p className="text-lg leading-relaxed text-[var(--muted)]">
            We believe time is the most precious resource you have.
            oraw helps you visualize your life as a grid of months or years,
            making the abstract concept of a 100-year lifespan tangible and meaningful.
          </p>
        </ScrollFadeIn>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          <ScrollSlideLeft delay={0} className="group rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--border-strong)] hover:shadow-lg">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-strong)] text-[var(--foreground)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-[var(--foreground)]">
              Time Awareness
            </h3>
            <p className="text-[var(--muted)]">
              Gain a powerful perspective on how you&apos;ve spent your time and how much is left.
            </p>
          </ScrollSlideLeft>

          <ScrollFadeIn delay={150} className="group rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--border-strong)] hover:shadow-lg">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-strong)] text-[var(--foreground)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7.2 7.2 0 0 0 9.8 9.8Z" />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-[var(--foreground)]">
              Dark & Light
            </h3>
            <p className="text-[var(--muted)]">
              Seamlessly switch between light and dark modes for a comfortable viewing experience.
            </p>
          </ScrollFadeIn>

          <ScrollSlideRight delay={300} className="group rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--border-strong)] hover:shadow-lg">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-strong)] text-[var(--foreground)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                <line x1="3" x2="21" y1="9" y2="9" />
                <line x1="9" x2="9" y1="21" y2="9" />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-[var(--foreground)]">
              Minimal Design
            </h3>
            <p className="text-[var(--muted)]">
              A clean, distraction-free interface that puts the focus on what matters — your life.
            </p>
          </ScrollSlideRight>
        </div>
      </div>
    </section>
  );
}
