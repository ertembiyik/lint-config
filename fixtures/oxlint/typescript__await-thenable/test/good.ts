import { expect, test } from "bun:test";

// bun:test types `.rejects` as non-thenable, though the matcher returns a promise.
test("rejects", async () => {
  await expect(Promise.reject(new Error("gone"))).rejects.toThrow("gone");
});
