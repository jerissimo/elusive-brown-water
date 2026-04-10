import clsx from 'clsx';

export function cn(...inputs: Array<string | undefined | false | null>) {
  return clsx(inputs);
}

export function formatCurrency(value: number | null | undefined) {
  if (value == null || Number.isNaN(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

export function formatPriceRange(min: number | null, max: number | null) {
  if (min == null && max == null) return 'Unknown';
  if (min != null && max != null && min !== max) {
    return `${formatCurrency(min)}–${formatCurrency(max)}`;
  }
  return formatCurrency(min ?? max ?? null);
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
