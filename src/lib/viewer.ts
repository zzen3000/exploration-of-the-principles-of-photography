export function stepIndex(current: number, direction: 1 | -1, total: number): number {
  if (total <= 1) return current
  return (current + direction + total) % total
}
