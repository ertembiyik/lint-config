declare global {
  namespace JSX {
    interface Element {
      readonly type: string;
    }
    interface IntrinsicElements {
      button: { onClick?: () => void; type?: "button" };
    }
  }
}

async function save(): Promise<void> {}

// An async event handler on a JSX attribute is fine; React ignores its promise.
export const button = <button type="button" onClick={async () => save()} />;
