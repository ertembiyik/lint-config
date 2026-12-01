export async function wait(): Promise<number> {
  const value = 1;
  await value; // ✗
  return value;
}
