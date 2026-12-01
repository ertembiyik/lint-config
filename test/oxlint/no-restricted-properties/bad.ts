declare const vi: { mock(path: string): void };
declare const test: { only(name: string, body: () => void): void };
declare const user: { name: string };
declare function greet(name: string): string;

export const name = Reflect.get(user, "name"); // ✗
export const greeting = Reflect.apply(greet, undefined, ["a"]); // ✗
vi.mock("./db"); // ✗
test.only("focused", () => {}); // ✗
