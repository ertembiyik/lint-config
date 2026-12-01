export function byId(items: Array<{ id: string }>): Map<string, { id: string }> {
  return new Map(items.map((item) => [item.id, item]));
}
