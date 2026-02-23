# Timeline â€” Life Heatmap

> A minimal, elegant web application that visualises the passage of a human life as a grid of squares. Enter your birthday and instantly see how much time you've lived â€” and how much remains â€” across months or years.

---

## Purpose & Philosophy

Life is finite. This app makes that idea tangible by rendering your lifespan (assumed 100 years) as a simple heatmap grid. Each filled square is time already spent; each empty square is time still ahead. The goal is quiet, reflective minimalism â€” not information overload.

---

## Core Features

### 1. Birthday Input
- A single, clean date-picker where the user enters their date of birth.
- On submission the heatmap grid renders immediately with a smooth entrance animation.

### 2. Heatmap Grid
- **Lived squares** â€” filled / highlighted.
- **Remaining squares** â€” outlined / muted.
- The current in-progress unit (year, month, etc.) is partially filled to show progress within that unit.
- Squares have **soft rounded corners** and generous spacing for visual breathing room.

### 3. Time-Scale Filters
| Filter       | Grid Size                 | Description                               |
|------------- |--------------------------|-------------------------------------------|
| **Months**   | ~40 Ã— 30 = 1 200 squares | Each square = 1 month across 100 years    |
| **Years**    | 100 squares (non-10x10)  | Default — each square = 1 year            |

- Switching between filters is animated: the grid morphs smoothly via CSS transitions / Framer-style layout animation.
- **Years** is the default view on load.

### 4. Statistics Bar
- Displays contextual stats below the grid:
  - Age (years & months)
  - Squares lived / total
  - Percentage of life completed
- Numbers animate on filter change (count-up effect).

---

## Design Language

### Color Theme
- **Black & white** foundation.
- **Not pure black `#000`** â€” use a warm off-black (e.g. `#111113`) and **not pure white** â€” use a soft off-white (e.g. `#F5F5F3`).
- Accent colour for the "lived" squares: a subtle warm grey tint or soft gradient to add depth without breaking the monochrome palette.

### Dark Mode & Light Mode
- Togglable via a minimal icon button (sun / moon).
- **Light mode**: off-white background, dark squares for lived time, light outlines for remaining.
- **Dark mode**: off-black background, light/glow squares for lived time, subtle outlines for remaining.
- Transition between modes is smooth (300ms ease).
- Remembers user preference in `localStorage` and respects `prefers-color-scheme` on first visit.

### Typography
- Primary font: **Inter** (clean, geometric, modern) â€” via `next/font/google`.
- Fallback: system sans-serif stack.
- Weights: 400 (body), 500 (labels), 600 (headings).
- Generous letter-spacing and line-height for elegance.

### Micro-Animations
- Grid entrance: squares fade + scale in with a staggered delay.
- Filter switch: grid re-renders with a smooth layout morph.
- Theme toggle: background and foreground cross-fade.
- Hover on squares: subtle scale-up + tooltip showing the exact date/period.

### Soft Corners & Spacing
- Border-radius on squares: `4pxâ€“6px` (small grid), `2px` (month grid).
- Cards and containers: `12pxâ€“16px` radius.
- Consistent 8px spacing grid throughout the layout.

---

## Responsive Design

| Breakpoint       | Behaviour                                                  |
|------------------|------------------------------------------------------------|
| **Desktop** â‰¥1024px | Centred container (max-width 720px), full grid visible  |
| **Tablet** 640â€“1023px | Grid scales down, squares shrink proportionally        |
| **Mobile** <640px | Grid wraps, squares become smaller; filter bar stacks vertically; birthday input is full-width |

- All touch targets â‰¥ 44px for mobile accessibility.
- No horizontal scroll on any viewport.

---

## Technical Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | **Next.js 16** (App Router)       |
| Styling     | **Tailwind CSS v4**               |
| Fonts       | `next/font/google` â€” Inter        |
| State       | React `useState` / `useReducer`   |
| Animations  | CSS transitions + Tailwind utilities (no extra libs) |
| Deployment  | Vercel (one-click)                |

---

## File Structure (planned)

```
app/
â”œâ”€â”€ context/
â”‚   â””â”€â”€ context.md          â† this file
â”œâ”€â”€ components/
â”‚   â”œâ”€â”€ BirthdayInput.tsx    â† date picker + submit
â”‚   â”œâ”€â”€ HeatmapGrid.tsx     â† the grid of squares
â”‚   â”œâ”€â”€ FilterBar.tsx        â† month / year toggle
â”‚   â”œâ”€â”€ StatsBar.tsx         â† age & percentage display
â”‚   â””â”€â”€ ThemeToggle.tsx      â† dark / light mode switch
â”œâ”€â”€ globals.css              â† design tokens, theme vars, base styles
â”œâ”€â”€ layout.tsx               â† root layout with font + theme provider
â””â”€â”€ page.tsx                 â† main page composing all components
```

---

## UX Flow

1. User lands on a clean page with a centred birthday input and a brief tagline.
2. User enters their birthday â†’ grid animates in (years view by default).
3. User can switch filters (months / years) â€” grid morphs smoothly.
4. User toggles dark â†” light mode at any time.
5. Stats bar updates in real-time as filters change.
6. On mobile, the layout stacks gracefully â€” always usable, always elegant.

---

## Guiding Principles

- **Less is more** â€” every element must earn its place.
- **Performance** â€” no unnecessary JS bundles; CSS-first animations.
- **Accessibility** â€” semantic HTML, ARIA labels, keyboard navigation.
- **Delight** â€” small, tasteful animations that reward interaction without being distracting.
