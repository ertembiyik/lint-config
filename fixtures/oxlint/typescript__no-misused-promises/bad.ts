async function save(): Promise<void> {}

export const onSave: () => void = save; // ✗

[1, 2].forEach(async () => save()); // ✗
