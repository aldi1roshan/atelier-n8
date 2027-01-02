"use client";

import { useSyncExternalStore } from "react";

const PREFIX = "atelier-n8:v1:";

const resets: (() => void)[] = [];

/** Empties every store, including ones whose page hasn’t been opened in this tab. */
export function clearAllData() {
  try {
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Storage is blocked, so there is only memory to clear.
  }
  resets.forEach((reset) => reset());
}

/**
 * A tiny external store mirrored to LocalStorage.
 *
 * The server snapshot is always `initial`, so markup hydrates cleanly, and React
 * swaps in the stored value straight afterwards. Changes made in other tabs
 * arrive through the `storage` event. Corrupt or blocked storage falls back to
 * `initial` and the store keeps working in memory.
 */
export function createPersistentStore<T>(name: string, initial: T, revive: (raw: unknown) => T) {
  const key = PREFIX + name;
  const listeners = new Set<() => void>();
  let state = initial;
  let loaded = false;

  const read = (): T => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? initial : revive(JSON.parse(raw));
    } catch {
      return initial;
    }
  };

  const get = (): T => {
    if (!loaded && typeof window !== "undefined") {
      state = read();
      loaded = true;
    }
    return state;
  };

  const set = (update: T | ((previous: T) => T)) => {
    const previous = get();
    const next = typeof update === "function" ? (update as (p: T) => T)(previous) : update;
    if (Object.is(next, previous)) return;
    state = next;
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Private mode or a full quota: carry on in memory.
    }
    listeners.forEach((listener) => listener());
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key !== key && event.key !== null) return;
    state = read();
    listeners.forEach((listener) => listener());
  };

  const subscribe = (listener: () => void) => {
    if (listeners.size === 0) window.addEventListener("storage", onStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  };

  const use = () => useSyncExternalStore(subscribe, get, () => initial);

  const reset = () => set(initial);
  resets.push(reset);

  return { get, set, use, reset };
}

const noop = () => () => {};

/** False on the server and during hydration, true afterwards. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
