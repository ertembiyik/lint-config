// Spelling choices that change no behaviour belong to the formatter, not the linter.
export function first(values: string[]): string | undefined {
  if (values.length === 0) return undefined;
  return values[0];
}

export function entry(name: string): { name: string; limit: number; escape: string } {
  return { name: name, limit: 1000000, escape: "\x1b" };
}

export function decode(bytes: Uint8Array): string {
  return new TextDecoder("UTF-8").decode(bytes);
}

export function path(): string {
  return "C:\\Users";
}

export function parse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error("Invalid JSON", { cause: err });
  }
}
