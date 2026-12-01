export function byId(items: Array<{ id: string }>): Record<string, { id: string }> {
  return items.reduce((all, item) => ({ ...all, [item.id]: item }), {}); // ✗
}
