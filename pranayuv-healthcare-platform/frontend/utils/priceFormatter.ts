export function formatINR(amount: number | string | undefined | null): string {
  if (amount === undefined || amount === null) return '';
  const n = Number(amount);
  if (Number.isNaN(n)) return '';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(n);
}

export default formatINR;
