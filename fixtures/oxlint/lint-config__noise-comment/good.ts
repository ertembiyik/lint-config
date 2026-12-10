/*
 * Copyright 2026 Example Inc.
 * Licensed under the Apache License, Version 2.0.
 */
// SPDX-License-Identifier: MIT

/// <reference types="node" />

/** A JSDoc comment says what a declaration is for. */
export class Cache {
  // MARK: Storage

  private readonly entries = new Map<string, number>();

  // INVARIANT: entries never holds a negative count.
  insert(key: string): void {
    this.entries.set(key, (this.entries.get(key) ?? 0) + 1); // SOURCE: profiler trace, 2026-11.
  }

  // WORKAROUND: Safari drops the first resize event (WebKit bug 12345), so measure on load.
  measure(): string {
    const url = "https://example.com"; // SAFETY: a constant host, never user input.
    const path = "// not a comment";
    return url + path;
  }
}

// oxlint-disable-next-line no-console -- command-line tool output
console.log(new Cache());

export const lazy = /* @__PURE__ */ Object.freeze({ cache: new Cache() });

// @ts-expect-error -- the fixture checks a deliberate type error
export const wrong: number = "1";
