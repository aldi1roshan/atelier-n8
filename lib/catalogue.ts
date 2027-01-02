"use client";

import { useMemo } from "react";
import { getProductById } from "@/data/products";
import { createPersistentStore } from "@/lib/persistent-store";
import type { Product } from "@/lib/types";

/** What the admin can change about a piece. Anything left out keeps its value in `data/products.ts`. */
export type ProductOverride = Partial<Pick<Product, "price" | "stock" | "badges">> & {
  hidden?: boolean;
};
export type LiveProduct = Product & { hidden: boolean };

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

export const catalogueStore = createPersistentStore<Record<string, ProductOverride>>(
  "catalogue",
  {},
  (raw) => (isRecord(raw) ? (raw as Record<string, ProductOverride>) : {}),
);

const merge = (product: Product, override?: ProductOverride): LiveProduct => ({
  ...product,
  hidden: false,
  ...override,
});

export function liveProductById(id: string): LiveProduct | undefined {
  const product = getProductById(id);
  return product && merge(product, catalogueStore.get()[id]);
}

/** A piece as the shop sells it. Hidden pieces read as out of stock. */
export function useLiveProduct(product: Product): LiveProduct {
  const override = catalogueStore.use()[product.id];
  const live = merge(product, override);
  return live.hidden ? { ...live, stock: 0 } : live;
}

/** The shop's view of a list: current prices and stock, without hidden pieces. */
export function useLiveProducts(list: Product[]): LiveProduct[] {
  const overrides = catalogueStore.use();
  return useMemo(
    () => list.map((p) => merge(p, overrides[p.id])).filter((p) => !p.hidden),
    [list, overrides],
  );
}

/** The admin's view of a list, hidden pieces included. */
export function useAllProducts(list: Product[]): LiveProduct[] {
  const overrides = catalogueStore.use();
  return useMemo(() => list.map((p) => merge(p, overrides[p.id])), [list, overrides]);
}

export const updateProduct = (id: string, patch: ProductOverride) =>
  catalogueStore.set((all) => ({ ...all, [id]: { ...all[id], ...patch } }));

/* ------------------------------------------------------- Stock movements */

export interface StockMovement {
  id: string;
  at: string;
  productId: string;
  change: number;
  balance: number;
  reason: string;
  by: string;
}

export const movementStore = createPersistentStore<StockMovement[]>("stock-movements", [], (raw) =>
  Array.isArray(raw) ? (raw as StockMovement[]) : [],
);

/** Adds or removes units, never below zero, and writes the movement down. */
export function moveStock(productId: string, change: number, reason: string, by: string) {
  const product = liveProductById(productId);
  if (!product) return;
  const balance = Math.max(0, product.stock + change);
  const applied = balance - product.stock;
  if (applied === 0) return;
  updateProduct(productId, { stock: balance });
  const at = new Date().toISOString();
  movementStore.set((list) =>
    [{ id: crypto.randomUUID(), at, productId, change: applied, balance, reason, by }, ...list].slice(0, 200),
  );
}
