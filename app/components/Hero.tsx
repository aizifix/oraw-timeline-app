"use client";

import Image from "next/image";
import Link from "next/link";

import { ScrollFadeIn } from "@/app/components/ScrollAnimation";
import { useTheme } from "@/app/components/ThemeProvider";

export function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--surface)] px-4 py-1.5 text-sm font-medium text-[var(--muted)] backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--foreground)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--foreground)]" />
          </span>
          Visualize your life in a new way
        </p>

        <h1 className="mb-6 text-5xl font-semibold tracking-tight text-[var(--foreground)] sm:text-7xl">
          oraw
          <span className="mt-2 block text-lg font-normal italic text-[var(--muted)] sm:text-xl">
            a timeline of your life time
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
          Transform your finite 100 years into a beautiful, visual heatmap. See where your time
          goes and what matters most — one month or year at a time.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/timeline"
            className="inline-flex h-14 items-center justify-center rounded-full bg-[var(--foreground)] px-8 text-base font-medium text-[var(--background)] shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
          >
            Start visualizing
            <svg
              className="ml-2 h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>

          <a
            href="#how-it-works"
            className="inline-flex h-14 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--surface)] px-8 text-base font-medium text-[var(--foreground)] backdrop-blur-sm transition-all hover:scale-[1.02] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
          >
            Learn more
          </a>
        </div>
      </div>

      <ScrollFadeIn delay={120} className="mt-20">
        <div className="flex justify-center">
          <figure className="relative mx-4 w-full max-w-4xl">
            <div className="pointer-events-none absolute inset-x-4 -top-8 h-16 rounded-full bg-[radial-gradient(circle,var(--bg-glow)_0%,transparent_70%)] opacity-70 blur-2xl" />
            <div className="pointer-events-none absolute inset-x-6 bottom-0 h-20 bg-gradient-to-b from-transparent to-[var(--background)]" />
            <div className="relative aspect-[1246/857] overflow-hidden rounded-xl bg-[var(--background)]">
              <Image
                src={isDark ? "/dark_mode.svg" : "/light_mode.svg"}
                alt={isDark ? "Timeline preview in dark mode" : "Timeline preview in light mode"}
                fill
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 80vw, 960px"
                className="object-contain object-top transition-opacity duration-300 ease-out"
              />
              <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/10" />
            </div>
          </figure>
        </div>
      </ScrollFadeIn>
    </section>
  );
}
