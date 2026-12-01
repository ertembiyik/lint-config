declare function save(): Promise<void>;

export async function onClick(): Promise<void> {
  await save();
}
