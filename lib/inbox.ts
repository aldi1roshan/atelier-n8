"use client";

import { createPersistentStore } from "@/lib/persistent-store";

export interface Message {
  id: string;
  at: string;
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface Subscriber {
  email: string;
  at: string;
}

const list = <T,>(raw: unknown) => (Array.isArray(raw) ? (raw as T[]) : []);

/** Messages and sign-ups made on this device. The admin reads them alongside its own. */
export const inboxStore = createPersistentStore<Message[]>("inbox", [], list<Message>);
export const subscriberStore = createPersistentStore<Subscriber[]>(
  "subscribers",
  [],
  list<Subscriber>,
);

export function receiveMessage(input: Omit<Message, "id" | "at">) {
  const message = { ...input, name: input.name.trim(), email: input.email.trim() };
  inboxStore.set((all) => [
    { ...message, id: crypto.randomUUID(), at: new Date().toISOString() },
    ...all,
  ]);
}

export function subscribe(input: string) {
  const email = input.trim().toLowerCase();
  subscriberStore.set((all) =>
    all.some((s) => s.email === email) ? all : [{ email, at: new Date().toISOString() }, ...all],
  );
}
