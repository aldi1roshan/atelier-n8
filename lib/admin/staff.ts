"use client";

import { createPersistentStore } from "@/lib/persistent-store";

export type Role = "owner" | "manager" | "fulfilment" | "care";

export const ROLES: Record<Role, { name: string; summary: string }> = {
  owner: { name: "Owner", summary: "Sees and changes everything, including the team." },
  manager: { name: "Store manager", summary: "Runs the collection, promotions and daily orders." },
  fulfilment: { name: "Fulfilment", summary: "Packs, ships and counts the stock." },
  care: { name: "Client care", summary: "Looks after clients, their orders and their messages." },
};

export const PERMISSIONS = {
  "orders.view": { label: "View orders", group: "Orders" },
  "orders.manage": { label: "Update orders", group: "Orders" },
  "products.edit": { label: "Edit prices and visibility", group: "Collection" },
  "stock.adjust": { label: "Adjust stock", group: "Collection" },
  "promos.manage": { label: "Manage promotions", group: "Collection" },
  "customers.view": { label: "View clients", group: "Clients" },
  "messages.reply": { label: "Read and answer messages", group: "Clients" },
  "reports.view": { label: "See revenue and reports", group: "Business" },
  "team.manage": { label: "Manage the team", group: "Business" },
  "settings.manage": { label: "Change settings", group: "Business" },
} as const;
export type Permission = keyof typeof PERMISSIONS;
export const ALL_PERMISSIONS = Object.keys(PERMISSIONS) as Permission[];

type Grants = Record<Role, Permission[]>;

const DEFAULT_GRANTS: Grants = {
  owner: ALL_PERMISSIONS,
  manager: [
    "orders.view",
    "orders.manage",
    "products.edit",
    "stock.adjust",
    "promos.manage",
    "customers.view",
    "messages.reply",
    "reports.view",
  ],
  fulfilment: ["orders.view", "orders.manage", "stock.adjust"],
  care: ["orders.view", "customers.view", "messages.reply"],
};

/** The owner always holds every permission, so nobody can lock the house out. */
export const grantStore = createPersistentStore<Grants>("admin-grants", DEFAULT_GRANTS, (raw) => ({
  ...DEFAULT_GRANTS,
  ...(raw as Partial<Grants>),
  owner: ALL_PERMISSIONS,
}));

export function toggleGrant(role: Exclude<Role, "owner">, permission: Permission) {
  grantStore.set((grants) => ({
    ...grants,
    [role]: grants[role].includes(permission)
      ? grants[role].filter((p) => p !== permission)
      : [...grants[role], permission],
  }));
}

/* ------------------------------------------------------------------ Team */

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
}

export const INITIAL_TEAM: StaffMember[] = [
  { id: "s1", name: "Nadia Prameswari", email: "nadia@example.com", role: "owner", active: true },
  { id: "s2", name: "Bima Santoso", email: "bima@example.com", role: "manager", active: true },
  { id: "s3", name: "Rangga Putra", email: "rangga@example.com", role: "fulfilment", active: true },
  { id: "s4", name: "Sekar Wulandari", email: "sekar@example.com", role: "care", active: true },
];

export const teamStore = createPersistentStore<StaffMember[]>("admin-team", INITIAL_TEAM, (raw) =>
  Array.isArray(raw) && raw.length > 0 ? (raw as StaffMember[]) : INITIAL_TEAM,
);

export const sessionStore = createPersistentStore<string | null>("admin-session", null, (raw) =>
  typeof raw === "string" ? raw : null,
);

export function currentStaff() {
  const id = sessionStore.get();
  return teamStore.get().find((member) => member.id === id && member.active) ?? null;
}

export function useStaff() {
  const id = sessionStore.use();
  return teamStore.use().find((member) => member.id === id && member.active) ?? null;
}

/** A check for the signed-in member: `can("orders.manage")`. */
export function useCan() {
  const staff = useStaff();
  const grants = grantStore.use();
  return (permission: Permission) => !!staff && grants[staff.role].includes(permission);
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

/* -------------------------------------------------------------- Activity */

export interface Activity {
  id: string;
  at: string;
  by: string;
  text: string;
  href?: string;
}

export const activityStore = createPersistentStore<Activity[]>("admin-activity", [], (raw) =>
  Array.isArray(raw) ? (raw as Activity[]) : [],
);

export function record(text: string, href?: string) {
  const entry = {
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    by: currentStaff()?.name ?? "Online store",
    text,
    href,
  };
  activityStore.set((all) => [entry, ...all].slice(0, 300));
}

/* -------------------------------------------------------------- Settings */

export interface Settings {
  /** At or below this many units a piece counts as running low. */
  lowStock: number;
  /** Orders waiting longer than this to be packed are marked late. */
  packWithinHours: number;
}

export const DEFAULT_SETTINGS: Settings = { lowStock: 5, packWithinHours: 24 };

export const settingsStore = createPersistentStore<Settings>(
  "admin-settings",
  DEFAULT_SETTINGS,
  (raw) => ({ ...DEFAULT_SETTINGS, ...(raw as Partial<Settings>) }),
);
