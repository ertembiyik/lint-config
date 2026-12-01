async function save(): Promise<void> {}

export const onSave: () => void = save; // ✗
