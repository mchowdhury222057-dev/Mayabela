/**
 * A tiny external store over one localStorage key, designed for
 * React's useSyncExternalStore:
 * - the server snapshot is always `null`, so SSR and hydration match;
 * - the browser snapshot is the raw stored string (a stable primitive);
 * - if storage is unavailable (private mode, quota, disabled) it silently
 *   falls back to in-memory state for the session;
 * - changes from other tabs are picked up via the `storage` event.
 */
export interface LocalStore {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => string | null;
  getServerSnapshot: () => string | null;
  read: () => string | null;
  write: (value: string | null) => void;
}

export function createLocalStore(key: string): LocalStore {
  const listeners = new Set<() => void>();
  let memory: string | null = null;
  let storageBroken = false;

  const read = (): string | null => {
    if (typeof window === "undefined") return null;
    if (storageBroken) return memory;
    try {
      return window.localStorage.getItem(key);
    } catch {
      storageBroken = true;
      return memory;
    }
  };

  const emit = () => listeners.forEach((listener) => listener());

  const write = (value: string | null) => {
    memory = value;
    if (typeof window !== "undefined" && !storageBroken) {
      try {
        if (value === null) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, value);
      } catch {
        storageBroken = true;
      }
    }
    emit();
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) emit();
  };

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    if (listeners.size === 1) window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  };

  return {
    subscribe,
    getSnapshot: read,
    getServerSnapshot: () => null,
    read,
    write,
  };
}
