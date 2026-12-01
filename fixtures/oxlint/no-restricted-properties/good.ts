declare const test: (name: string, body: () => void) => void;
declare const user: { name: string };
declare function greet(name: string): string;

export const name = user.name;
export const greeting = greet("a");
test("runs with the suite", () => {});
