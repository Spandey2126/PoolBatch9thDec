export function percentile(values: number[], p: number): number {
  if (values.length === 0) throw new Error('Cannot calculate percentile of an empty list.');
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.ceil((p / 100) * sorted.length) - 1;
  return sorted[Math.max(0, Math.min(index, sorted.length - 1))];
}

export function average(values: number[]): number {
  if (values.length === 0) throw new Error('Cannot calculate average of an empty list.');
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
