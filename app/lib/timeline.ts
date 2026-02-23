export type TimeScale = "months" | "years";

export type ScaleOption = {
  value: TimeScale;
  label: string;
  shortLabel: string;
  description: string;
  totalUnits: number;
  columns: number;
};

export type AgeBreakdown = {
  years: number;
  months: number;
};

export type GridCell = {
  index: number;
  progress: number;
  start: Date;
  end: Date;
  label: string;
};

export const LIFE_EXPECTANCY_YEARS = 100;

export const SCALE_OPTIONS: readonly ScaleOption[] = [
  {
    value: "months",
    label: "Months",
    shortLabel: "Month",
    description: "1,200 months",
    totalUnits: LIFE_EXPECTANCY_YEARS * 12,
    columns: 40,
  },
  {
    value: "years",
    label: "Years",
    shortLabel: "Year",
    description: "100 squares",
    totalUnits: LIFE_EXPECTANCY_YEARS,
    columns: 20,
  },
] as const;

const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function addYears(date: Date, years: number) {
  const next = new Date(date);
  next.setFullYear(next.getFullYear() + years);
  return next;
}

function addMonths(date: Date, months: number) {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
}

function getScaleOption(scale: TimeScale) {
  const option = SCALE_OPTIONS.find((item) => item.value === scale);

  if (!option) {
    throw new Error(`Unsupported scale: ${scale}`);
  }

  return option;
}

export function getScaleOptionByValue(scale: TimeScale) {
  return getScaleOption(scale);
}

export function parseBirthdayInput(value: string): Date | null {
  const parts = value.split("-").map(Number);

  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return null;
  }

  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  date.setHours(0, 0, 0, 0);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function isFutureBirthday(date: Date, now = new Date()) {
  const today = new Date(now);
  today.setHours(23, 59, 59, 999);

  return date.getTime() > today.getTime();
}

function formatRange(start: Date, end: Date) {
  return `${fullDateFormatter.format(start)} to ${fullDateFormatter.format(end)}`;
}

function buildCellLabel(scale: TimeScale, index: number, start: Date, end: Date) {
  if (scale === "months") {
    return `${monthFormatter.format(start)}: ${formatRange(start, end)}`;
  }

  return `Year ${index + 1}: ${formatRange(start, end)}`;
}

export function buildGridCells(
  birthDate: Date,
  scale: TimeScale,
  now = new Date(),
): GridCell[] {
  const option = getScaleOption(scale);

  const unitBoundaryAt =
    scale === "months"
      ? (index: number) => addMonths(birthDate, index)
      : (index: number) => addYears(birthDate, index);

  const nowMs = now.getTime();
  const cells: GridCell[] = new Array(option.totalUnits);

  for (let index = 0; index < option.totalUnits; index += 1) {
    const start = unitBoundaryAt(index);
    const end = unitBoundaryAt(index + 1);
    const durationMs = end.getTime() - start.getTime();
    const rawProgress =
      durationMs <= 0 ? 0 : (nowMs - start.getTime()) / (end.getTime() - start.getTime());

    cells[index] = {
      index,
      progress: clamp(rawProgress, 0, 1),
      start,
      end,
      label: buildCellLabel(scale, index, start, end),
    };
  }

  return cells;
}

export function sumProgress(cells: readonly GridCell[]) {
  let total = 0;

  for (const cell of cells) {
    total += cell.progress;
  }

  return total;
}

export function getAgeBreakdown(birthDate: Date, now = new Date()): AgeBreakdown {
  if (now.getTime() <= birthDate.getTime()) {
    return { years: 0, months: 0 };
  }

  let totalMonths =
    (now.getFullYear() - birthDate.getFullYear()) * 12 +
    (now.getMonth() - birthDate.getMonth());

  if (now.getDate() < birthDate.getDate()) {
    totalMonths -= 1;
  }

  totalMonths = Math.max(0, totalMonths);

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
  };
}

export function getLifeCompletionPercent(birthDate: Date, now = new Date()) {
  const lifeEnd = addYears(birthDate, LIFE_EXPECTANCY_YEARS);
  const totalMs = lifeEnd.getTime() - birthDate.getTime();

  if (totalMs <= 0) {
    return 0;
  }

  return clamp((now.getTime() - birthDate.getTime()) / totalMs, 0, 1);
}
