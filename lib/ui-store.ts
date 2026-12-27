"use client";

import { useSyncExternalStore } from "react";

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  action?: { label: string; onClick?: () => void; href?: string };
}

interface UIState {
  panel: "cart" | "search" | "menu" | null;
  quickViewId: string | null;
  toasts: ToastMessage[];
}

const INITIAL: UIState = { panel: null, quickViewId: null, toasts: [] };

let state = INITIAL;
const listeners = new Set<() => void>();

const set = (patch: Partial<UIState>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Ephemeral interface state: open panels, quick view and toasts. */
export const useUI = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL,
  );

export const openPanel = (panel: UIState["panel"]) => set({ panel, quickViewId: null });
export const closePanel = () => state.panel && set({ panel: null });
export const openQuickView = (quickViewId: string) => set({ quickViewId });
export const closeQuickView = () => state.quickViewId && set({ quickViewId: null });

let nextToast = 1;

export function toast(message: Omit<ToastMessage, "id">) {
  const id = nextToast++;
  set({ toasts: [...state.toasts.slice(-2), { ...message, id }] });
}

export const dismissToast = (id: number) =>
  set({ toasts: state.toasts.filter((t) => t.id !== id) });
