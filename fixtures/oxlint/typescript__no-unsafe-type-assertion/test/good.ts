// A test asserts the shape it expects; a wrong cast fails the expectation anyway.
export function label(value: unknown): string {
  return value as string;
}
