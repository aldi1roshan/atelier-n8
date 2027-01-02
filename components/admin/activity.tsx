"use client";

import Link from "next/link";
import { useState } from "react";
import { useActivity, useOrders } from "@/lib/admin/data";
import { initials } from "@/lib/admin/staff";
import { formatDate } from "@/lib/utils";
import { AdminPage, Blank, More, Panel, Segments } from "./ui";

const PAGE = 30;

export function ActivityAdmin() {
  const entries = useActivity(useOrders());
  const [who, setWho] = useState("Everyone");
  const [limit, setLimit] = useState(PAGE);
  const people = [...new Set(entries.map((e) => e.by))];
  const list = entries.filter((e) => who === "Everyone" || e.by === who);
  const shown = list.slice(0, limit);
  const days = [...new Set(shown.map((e) => formatDate(e.at)))];

  return (
    <AdminPage title="Activity" need="reports.view" intro="Who did what, and when.">
      <Segments
        className="mb-4"
        label="Person"
        value={who}
        onChange={(v) => {
          setWho(v);
          setLimit(PAGE);
        }}
        options={["Everyone", ...people].map((p) => ({ value: p, label: p }))}
      />
      <Panel flush>
        {list.length === 0 && <Blank>Nothing yet.</Blank>}
        {days.map((day) => (
          <div key={day} className="border-t first:border-0">
            <h2 className="px-5 pb-1 pt-5 font-serif text-lg sm:px-7">{day}</h2>
            <ul className="pb-3">
              {shown.filter((e) => formatDate(e.at) === day).map((e) => (
                <li key={e.id} className="flex items-center gap-4 px-5 py-2 leading-snug sm:px-7">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-sand text-2xs font-medium">{initials(e.by)}</span>
                  <span className="min-w-0 flex-1">
                    {e.href ? <Link href={e.href} className="link-hover">{e.text}</Link> : e.text}
                    <span className="block text-sm text-umber">{e.by}</span>
                  </span>
                  <time dateTime={e.at} className="text-sm tabular-nums text-umber">
                    {new Date(e.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
                  </time>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {list.length > 0 && <More shown={shown.length} total={list.length} onMore={() => setLimit(limit + PAGE)} />}
      </Panel>
    </AdminPage>
  );
}
