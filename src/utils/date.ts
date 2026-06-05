export function todayISODate(): string {
  return toISODate(new Date());
}

export function toISODate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function parseISODate(value: string): Date {
  if (!value) return new Date();
  const parsed = new Date(`${value}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export function formatDate(value: string): string {
  if (!value) return '';
  const d = parseISODate(value);
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function daysBetween(fromIso: string, toIso: string): number {
  const from = parseISODate(fromIso);
  const to = parseISODate(toIso);
  const ms = to.getTime() - from.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function addMonths(iso: string, months: number): string {
  const d = parseISODate(iso);
  d.setMonth(d.getMonth() + months);
  return toISODate(d);
}

export function addDays(iso: string, days: number): string {
  const d = parseISODate(iso);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

export function formatRemainingDays(toIso: string): string {
  if (!toIso) return '';
  const today = todayISODate();
  const days = daysBetween(today, toIso);
  if (days < 0) return 'Past due';
  if (days === 0) return 'Today';
  if (days === 1) return 'in 1 day';
  if (days < 30) return `in ${days} days`;
  if (days < 365) {
    const months = Math.round(days / 30);
    return months === 1 ? 'in 1 month' : `in ${months} months`;
  }
  const years = Math.floor(days / 365);
  const remDays = days - years * 365;
  if (remDays < 30) return years === 1 ? 'in 1 year' : `in ${years} years`;
  return years === 1
    ? `in 1 year · ${days} days`
    : `in ${years} years · ${days} days`;
}

export function clampProgress(start: string, end: string): number {
  const startDate = parseISODate(start);
  const endDate = parseISODate(end);
  const now = new Date();
  const span = endDate.getTime() - startDate.getTime();
  if (span <= 0) return 1;
  const elapsed = now.getTime() - startDate.getTime();
  return Math.max(0, Math.min(1, elapsed / span));
}

export function formatRelativeDate(value: string): string {
  if (!value) return '';
  const today = todayISODate();
  const diff = daysBetween(value, today);

  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff > 1 && diff < 7) return `${diff}d ago`;

  const d = parseISODate(value);
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
}
