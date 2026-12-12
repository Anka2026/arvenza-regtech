/**
 * Card grid classes that never leave a single orphan card on the last row
 * (e.g. 5 → 3 + 2 at full width, 8 → 4 + 4, 7 → 4 + 3).
 */
export function balancedGrid(count: number): { grid: string; item: (index: number) => string } {
  const lastOddOnTablet = (index: number) => (count % 2 === 1 && index === count - 1 ? "sm:col-span-2" : "");

  switch (count) {
    case 1:
      return { grid: "grid gap-3", item: () => "" };
    case 2:
    case 4:
      return { grid: "grid gap-3 sm:grid-cols-2", item: () => "" };
    case 5:
      return {
        grid: "grid gap-3 sm:grid-cols-2 lg:grid-cols-6",
        item: (index) => (index < 3 ? "lg:col-span-2" : `lg:col-span-3 ${lastOddOnTablet(index)}`),
      };
    case 7:
      return {
        grid: "grid gap-3 sm:grid-cols-2 lg:grid-cols-12",
        item: (index) => (index < 4 ? "lg:col-span-3" : `lg:col-span-4 ${lastOddOnTablet(index)}`),
      };
    case 8:
      return { grid: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4", item: () => "" };
    default:
      return {
        grid: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
        item: (index) => (lastOddOnTablet(index) ? "sm:col-span-2 lg:col-span-1" : ""),
      };
  }
}
