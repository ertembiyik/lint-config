type User = { name: string };

export const user: User = { name: "a" };
export const other = { name: "b" } satisfies User;
