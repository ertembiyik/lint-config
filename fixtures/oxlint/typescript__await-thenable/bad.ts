export async function wait(): Promise<number> {
  const value = 1;
  return await value; // ✗
}
