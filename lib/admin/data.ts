"use client";

import { useMemo } from "react";
import { PRODUCTS, getProductById } from "@/data/products";
import {
  historicMessages,
  historicOrders,
  historicSubscribers,
  type HistoricOrder,
  type StatusEvent,
} from "@/lib/admin/seed";
import { activityStore, currentStaff, record, type Activity } from "@/lib/admin/staff";
import { moveStock } from "@/lib/catalogue";
import { inboxStore, subscriberStore, type Message } from "@/lib/inbox";
import { createPersistentStore } from "@/lib/persistent-store";
import { ordersStore } from "@/lib/stores";
import type { CategorySlug, Order, OrderStatus } from "@/lib/types";

const DAY = 24 * 3_600_000;
const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const asMap = <T,>(raw: unknown) => (isRecord(raw) ? (raw as Record<string, T>) : {});

/* ---------------------------------------------------------------- Orders */

export type AdminOrder = HistoricOrder & { note: string };

interface OrderPatch {
  status?: OrderStatus;
  events?: StatusEvent[];
  tracking?: string;
  note?: string;
}

const orderPatches = createPersistentStore<Record<string, OrderPatch>>(
  "admin-orders",
  {},
  asMap<OrderPatch>,
);

/** History is rebuilt at most once a minute, so orders keep moving while the page stays open. */
let cache: { minute: number; now: Date; orders: HistoricOrder[] } | null = null;
function history() {
  const minute = Math.floor(Date.now() / 60_000);
  if (cache?.minute !== minute) {
    const now = new Date(minute * 60_000);
    cache = { minute, now, orders: historicOrders(now) };
  }
  return cache!;
}

/** The moment the current figures describe. */
export const asOf = () => history().now;

const fromStore = (order: Order): HistoricOrder => ({
  ...order,
  history: [
    { status: "Awaiting payment", at: order.placedAt, by: "Online store" },
    { status: "Confirmed", at: order.placedAt, by: "Online store" },
  ],
});

function applyPatch(order: HistoricOrder, patch?: OrderPatch): AdminOrder {
  if (!patch) return { ...order, note: "" };
  return {
    ...order,
    status: patch.status ?? order.status,
    tracking: patch.tracking ?? order.tracking,
    note: patch.note ?? "",
    // Once somebody steps in, their events replace whatever would have followed.
    history: patch.events ?? order.history,
  };
}

/** Orders placed in the shop on this device, together with the house's history. */
export function useOrders(): AdminOrder[] {
  const placed = ordersStore.use();
  const patches = orderPatches.use();
  const past = history().orders;
  return useMemo(
    () =>
      [...placed.map(fromStore), ...past]
        .map((order) => applyPatch(order, patches[order.number]))
        .sort((a, b) => b.placedAt.localeCompare(a.placedAt)),
    [placed, patches, past],
  );
}

const patchOrder = (number: string, patch: OrderPatch) =>
  orderPatches.set((all) => ({ ...all, [number]: { ...all[number], ...patch } }));

/** Keeps the client's own copy of the order in step, so their account shows the same thing. */
const syncClientCopy = (number: string, patch: Partial<Order>) =>
  ordersStore.set((orders) =>
    orders.some((o) => o.number === number)
      ? orders.map((o) => (o.number === number ? { ...o, ...patch } : o))
      : orders,
  );

export const NEXT_STEP: Partial<Record<OrderStatus, { to: OrderStatus; label: string }>> = {
  "Awaiting payment": { to: "Confirmed", label: "Mark as paid" },
  Confirmed: { to: "Packed", label: "Mark as packed" },
  Packed: { to: "Shipped", label: "Mark as shipped" },
  Shipped: { to: "Delivered", label: "Mark as delivered" },
};

export const canCancel = (status: OrderStatus) =>
  status === "Awaiting payment" || status === "Confirmed" || status === "Packed";

export function setOrderStatus(order: AdminOrder, status: OrderStatus, tracking?: string) {
  const by = currentStaff()?.name ?? "Online store";
  const events = [...order.history, { status, at: new Date().toISOString(), by }];
  const extra = tracking ? { tracking } : {};
  patchOrder(order.number, { status, events, ...extra });
  syncClientCopy(order.number, { status, ...extra });
  if (status === "Cancelled") {
    order.items.forEach((i) => moveStock(i.productId, i.quantity, `${order.number} cancelled`, by));
  }
  record(`${order.number} is now ${status.toLowerCase()}`, `/admin/orders/${order.number}`);
}

export const setOrderNote = (number: string, note: string) => patchOrder(number, { note });

/* --------------------------------------------------------------- Figures */

/** Money the house has earned: paid for and not cancelled. */
export const counts = (order: Order) =>
  order.status !== "Awaiting payment" && order.status !== "Cancelled";

export const RANGES = [7, 30, 90] as const;
export type Range = (typeof RANGES)[number];

const startOfDay = (date: Date, offset = 0) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() - offset);

/** Orders from `days` whole days ending today, or from the equal period before that. */
export function within(orders: AdminOrder[], days: number, previous = false) {
  const now = asOf();
  const from = startOfDay(now, previous ? days * 2 - 1 : days - 1).toISOString();
  const to = previous ? startOfDay(now, days - 1).toISOString() : null;
  return orders.filter((o) => o.placedAt >= from && (!to || o.placedAt < to));
}

export const revenueOf = (orders: Order[]) =>
  orders.reduce((sum, o) => (counts(o) ? sum + o.total : sum), 0);

export interface DayPoint {
  date: Date;
  revenue: number;
  orders: number;
  previous: number;
}

export function dailySeries(orders: AdminOrder[], days: number): DayPoint[] {
  const now = asOf();
  const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  const totals = new Map<string, { revenue: number; orders: number }>();
  for (const order of orders) {
    if (!counts(order)) continue;
    const k = key(new Date(order.placedAt));
    const day = totals.get(k) ?? { revenue: 0, orders: 0 };
    totals.set(k, { revenue: day.revenue + order.total, orders: day.orders + 1 });
  }
  return Array.from({ length: days }, (_, i) => {
    const date = startOfDay(now, days - 1 - i);
    const day = totals.get(key(date));
    const before = totals.get(key(startOfDay(now, days * 2 - 1 - i)));
    return {
      date,
      revenue: day?.revenue ?? 0,
      orders: day?.orders ?? 0,
      previous: before?.revenue ?? 0,
    };
  });
}

/** Change against an earlier figure, or null when there is nothing to compare with. */
export const change = (now: number, before: number) => (before > 0 ? now / before - 1 : null);

export function unitsSold(orders: Order[]) {
  const sold = new Map<string, { units: number; revenue: number }>();
  for (const order of orders) {
    if (!counts(order)) continue;
    for (const item of order.items) {
      const entry = sold.get(item.productId) ?? { units: 0, revenue: 0 };
      sold.set(item.productId, {
        units: entry.units + item.quantity,
        revenue: entry.revenue + item.quantity * item.unitPrice,
      });
    }
  }
  return sold;
}

/** Sums `value` by `key`, largest first. */
export function tally<T>(rows: T[], key: (row: T) => string, value: (row: T) => number) {
  const sums = new Map<string, number>();
  rows.forEach((row) => sums.set(key(row), (sums.get(key(row)) ?? 0) + value(row)));
  return [...sums].map(([label, amount]) => ({ label, amount })).sort((a, b) => b.amount - a.amount);
}

export const categoryOf = (productId: string): CategorySlug | undefined =>
  getProductById(productId)?.category;

export const CATALOGUE = PRODUCTS;

/* --------------------------------------------------------------- Clients */

export interface Client {
  email: string;
  name: string;
  phone: string;
  city: string;
  province: string;
  orders: AdminOrder[];
  spent: number;
  first: string;
  last: string;
  tier: "Private client" | "Returning" | "New";
}

export const PRIVATE_CLIENT_AT = 75_000_000;

export function clientsFrom(orders: AdminOrder[]): Client[] {
  const groups = new Map<string, AdminOrder[]>();
  orders.forEach((o) => {
    const email = o.customer.email.toLowerCase();
    groups.set(email, [...(groups.get(email) ?? []), o]);
  });
  return [...groups]
    .map(([email, list]): Client => {
      const spent = revenueOf(list);
      const { fullName, phone, city, province } = list[0].customer;
      return {
        email,
        name: fullName,
        phone,
        city,
        province,
        orders: list,
        spent,
        first: list[list.length - 1].placedAt,
        last: list[0].placedAt,
        tier: spent >= PRIVATE_CLIENT_AT ? "Private client" : list.length > 1 ? "Returning" : "New",
      };
    })
    .sort((a, b) => b.spent - a.spent);
}

export const clientNotes = createPersistentStore<Record<string, string>>(
  "admin-client-notes",
  {},
  asMap<string>,
);

/* -------------------------------------------------------------- Messages */

export interface AdminMessage extends Message {
  read: boolean;
  answered: boolean;
}

const messageStates = createPersistentStore<Record<string, { read?: boolean; answered?: boolean }>>(
  "admin-messages",
  {},
  asMap<{ read?: boolean; answered?: boolean }>,
);

export function useMessages(): AdminMessage[] {
  const received = inboxStore.use();
  const states = messageStates.use();
  const now = asOf();
  return useMemo(
    () =>
      [...received.map((m) => ({ ...m, answered: false })), ...historicMessages(now)]
        .map((m) => {
          const answered = states[m.id]?.answered ?? m.answered;
          return { ...m, answered, read: answered || (states[m.id]?.read ?? false) };
        })
        .sort((a, b) => b.at.localeCompare(a.at)),
    [received, states, now],
  );
}

export const markRead = (id: string) =>
  messageStates.set((all) => (all[id]?.read ? all : { ...all, [id]: { ...all[id], read: true } }));

export function setAnswered(message: AdminMessage, answered: boolean) {
  messageStates.set((all) => ({ ...all, [message.id]: { read: true, answered } }));
  record(
    answered ? `Answered ${message.name}` : `Reopened the message from ${message.name}`,
    "/admin/messages",
  );
}

export function useSubscribers() {
  const joined = subscriberStore.use();
  const now = asOf();
  return useMemo(() => {
    const known = new Set(joined.map((s) => s.email));
    return [...joined, ...historicSubscribers(now).filter((s) => !known.has(s.email))];
  }, [joined, now]);
}

/* -------------------------------------------------------------- Activity */

/** What staff did in the admin, together with the last few days of order handling. */
export function useActivity(orders: AdminOrder[]): Activity[] {
  const log = activityStore.use();
  return useMemo(() => {
    const since = new Date(asOf().getTime() - 5 * DAY).toISOString();
    const logged = new Set(log.map((entry) => `${entry.at.slice(0, 18)}${entry.by}`));
    const handled = orders.flatMap((order) =>
      order.history
        .filter((e) => e.at >= since && e.status !== "Awaiting payment")
        .filter((e) => !logged.has(`${e.at.slice(0, 18)}${e.by}`))
        .map((e) => ({
          id: `${order.number}-${e.status}`,
          at: e.at,
          by: e.by,
          text: `${order.number} is now ${e.status.toLowerCase()}`,
          href: `/admin/orders/${order.number}`,
        })),
    );
    return [...log, ...handled].sort((a, b) => b.at.localeCompare(a.at));
  }, [log, orders]);
}

/* ---------------------------------------------------------------- Format */

/** "Rp 1,24 M" (miliar) and "Rp 842 jt" (juta), for axes and large figures. */
export function compactIDR(amount: number) {
  const format = (n: number, digits: number) =>
    n.toLocaleString("id-ID", { maximumFractionDigits: digits });
  if (amount >= 1e9) return `Rp\u00A0${format(amount / 1e9, 2)}\u00A0M`;
  if (amount >= 1e6) return `Rp\u00A0${format(amount / 1e6, amount < 1e7 ? 1 : 0)}\u00A0jt`;
  return `Rp\u00A0${format(amount, 0)}`;
}

export const shortDate = (date: string | Date) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" }).format(new Date(date));

export const dateTime = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));

export function ago(iso: string) {
  const minutes = Math.max(0, Math.round((asOf().getTime() - new Date(iso).getTime()) / 60_000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  return days < 14 ? `${days} d ago` : shortDate(iso);
}

/* ------------------------------------------------------------------- CSV */

/** Downloads rows as a CSV file that opens cleanly in Excel and Google Sheets. */
export function downloadCSV(name: string, header: string[], rows: (string | number)[][]) {
  const cell = (value: string | number) => {
    // A leading =, +, - or @ would run as a formula in a spreadsheet.
    const text = typeof value === "string" && /^[=+\-@\t\r]/.test(value) ? `'${value}` : String(value);
    return `"${text.replaceAll('"', '""')}"`;
  };
  const csv = [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
