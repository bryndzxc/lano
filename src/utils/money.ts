const SYMBOLS: Record<string, string> = {
  PHP: '₱',
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
};

export function currencySymbol(currency: string): string {
  return SYMBOLS[currency.toUpperCase()] ?? `${currency.toUpperCase()} `;
}

export function formatAmount(amount: number): string {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatMoney(amount: number, currency: string): string {
  return `${currencySymbol(currency)}${formatAmount(amount)}`;
}

export function splitAmount(amount: number): { whole: string; cents: string } {
  const formatted = formatAmount(amount);
  const [whole, cents = '00'] = formatted.split('.');
  return { whole, cents: `.${cents}` };
}
