// Holds the cached entries. // ✗
export class Cache {
  // TODO: evict old entries // ✗
  private readonly entries = new Map<string, number>();

  insert(key: string): void {
    // increment the counter // ✗
    this.entries.set(key, (this.entries.get(key) ?? 0) + 1); // add one // ✗
  }

  // SAFETY: // ✗
  flush(): void {
    this.entries.clear();
  }

  // Safety: lowercase tags don't count. // ✗
  reset(): void {
    this.entries.clear();
  }

  /* removed the old cache // ✗
   */
  clear(): void {
    this.entries.clear();
  }
}
