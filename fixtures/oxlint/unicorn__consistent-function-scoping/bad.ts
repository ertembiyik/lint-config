export function total(values: Array<number>): number {
  function double(value: number): number { // ✗
    return value * 2;
  }
  return values.map(double).reduce((sum, value) => sum + value, 0);
}
