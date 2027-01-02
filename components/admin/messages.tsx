"use client";

import { ArrowLeft, Check, Download, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ago, clientsFrom, dateTime, downloadCSV, markRead, setAnswered, useMessages, useOrders, useSubscribers, type AdminMessage } from "@/lib/admin/data";
import { useCan } from "@/lib/admin/staff";
import { toast } from "@/lib/ui-store";
import { cn, formatDate } from "@/lib/utils";
import { AdminPage, Blank, Panel, Segments } from "./ui";

type Tab = "open" | "answered" | "newsletter";

export function MessagesAdmin() {
  const messages = useMessages();
  const subscribers = useSubscribers();
  const [tab, setTab] = useState<Tab>("open");
  const [openId, setOpenId] = useState<string | null>(null);

  const list = messages.filter((m) => m.answered === (tab === "answered"));
  const picked = list.find((m) => m.id === openId);
  // Wide screens always show a message; phones wait until one is tapped.
  const reading = picked ?? list[0];

  return (
    <AdminPage title="Messages" need="messages.reply" intro="Everything sent from the contact page and the newsletter form.">
      <Segments
        className="mb-4"
        label="Folder"
        value={tab}
        onChange={(t) => {
          setTab(t);
          setOpenId(null);
        }}
        options={[
          { value: "open" as const, label: "To answer", count: messages.filter((m) => !m.answered).length },
          { value: "answered" as const, label: "Answered", count: messages.filter((m) => m.answered).length },
          { value: "newsletter" as const, label: "Newsletter", count: subscribers.length },
        ]}
      />
      {tab === "newsletter" ? (
        <Panel
          flush
          title="Letters from the workroom"
          aside={
            <button type="button" className="link-line inline-flex items-center gap-2 text-ink" onClick={() => downloadCSV("atelier-n8-newsletter", ["Email", "Joined"], subscribers.map((s) => [s.email, s.at]))}>
              <Download aria-hidden className="size-4 stroke-[1.5]" /> Export CSV
            </button>
          }
        >
          <ul>
            {subscribers.map((s) => (
              <li key={s.email} className="flex flex-wrap justify-between gap-x-6 border-t px-5 py-3.5 sm:px-7">
                <span className="break-all">{s.email}</span>
                <span className="text-umber">Joined {formatDate(s.at)}</span>
              </li>
            ))}
          </ul>
        </Panel>
      ) : list.length === 0 ? (
        <Panel flush><Blank>{tab === "open" ? "The inbox is clear. Well done." : "Nothing answered yet."}</Blank></Panel>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
          <ul className={cn("bg-paper", picked && "hidden lg:block")}>
            {list.map((m) => (
              <li key={m.id} className="border-t first:border-0">
                <button
                  type="button"
                  aria-current={m.id === reading.id || undefined}
                  onClick={() => {
                    setOpenId(m.id);
                    markRead(m.id);
                  }}
                  className="w-full px-5 py-4 text-left transition-colors hover:bg-ivory/70 lg:aria-[current=true]:bg-sand"
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className={cn("truncate", !m.read && "font-semibold")}>
                      {!m.read && <span className="mr-2 inline-block size-2 rounded-full bg-alert align-middle"><span className="sr-only">New</span></span>}
                      {m.name}
                    </span>
                    <span className="shrink-0 text-sm text-umber">{ago(m.at)}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-sm text-umber">{m.message}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className={cn(!picked && "hidden lg:block")}>
            <button type="button" onClick={() => setOpenId(null)} className="mb-3 inline-flex items-center gap-2 py-2 lg:hidden">
              <ArrowLeft aria-hidden className="size-4 stroke-[1.5]" /> All messages
            </button>
            <Letter message={reading} />
          </div>
        </div>
      )}
    </AdminPage>
  );
}

function Letter({ message }: { message: AdminMessage }) {
  const can = useCan();
  const client = clientsFrom(useOrders()).find((c) => c.email === message.email.toLowerCase());
  const first = message.name.split(" ")[0];
  const reply = `mailto:${message.email}?subject=${encodeURIComponent(`ATELIER N°8: ${message.topic}`)}&body=${encodeURIComponent(`Dear ${first},\n\nThank you for writing to us.\n\n`)}`;
  return (
    <Panel className="lg:min-h-96">
      <p className="text-sm text-umber">{message.topic}, {dateTime(message.at)}</p>
      <h2 className="display mt-2 text-3xl">{message.name}</h2>
      <p className="mt-1.5 break-all text-umber">
        {message.email}
        {client && can("customers.view") && (
          <>
            {" · "}
            <Link href={`/admin/clients?open=${encodeURIComponent(client.email)}`} className="link-line text-ink">{client.tier}</Link>
          </>
        )}
      </p>
      <p className="mt-8 max-w-[60ch] whitespace-pre-wrap text-lg leading-relaxed">{message.message}</p>
      <div className="mt-10 flex flex-wrap gap-3 border-t pt-6">
        <Button asChild><a href={reply}><Mail /> Reply by email</a></Button>
        <Button
          variant="outline"
          onClick={() => {
            setAnswered(message, !message.answered);
            toast({ title: message.answered ? "Back in the inbox" : "Marked as answered", description: message.name });
          }}
        >
          {message.answered ? "Move back to inbox" : <><Check /> Mark as answered</>}
        </Button>
      </div>
    </Panel>
  );
}
