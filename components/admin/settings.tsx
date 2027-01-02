"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { TextField } from "@/components/ui/field";
import { record, settingsStore } from "@/lib/admin/staff";
import { clearAllData } from "@/lib/persistent-store";
import { toast } from "@/lib/ui-store";
import { AdminPage, Panel } from "./ui";

export function SettingsAdmin() {
  const saved = settingsStore.use();
  const [low, setLow] = useState(String(saved.lowStock));
  const [hours, setHours] = useState(String(saved.packWithinHours));
  const valid = (text: string, min: number, max: number) => /^\d+$/.test(text) && Number(text) >= min && Number(text) <= max;
  const lowOk = valid(low, 0, 100);
  const hoursOk = valid(hours, 1, 168);

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!lowOk || !hoursOk) return;
    settingsStore.set({ lowStock: Number(low), packWithinHours: Number(hours) });
    record("Settings updated", "/admin/settings");
    toast({ title: "Settings saved" });
  };

  return (
    <AdminPage title="Settings" need="settings.manage">
      <div className="grid max-w-3xl gap-4">
        <Panel title="Working rules">
          <form noValidate onSubmit={save} className="grid gap-6 sm:grid-cols-2">
            <TextField label="Running low at" type="number" value={low} onChange={(e) => setLow(e.target.value)} error={lowOk ? undefined : "Enter a number from 0 to 100."} hint="Pieces left before a warning appears" />
            <TextField label="Pack within" type="number" value={hours} onChange={(e) => setHours(e.target.value)} error={hoursOk ? undefined : "Enter a number from 1 to 168."} hint="Hours before an order counts as late" />
            <div className="sm:col-span-2"><Button type="submit">Save settings</Button></div>
          </form>
        </Panel>
        <Panel title="Start again">
          <p className="max-w-[60ch] text-umber">
            Everything you change is kept in this browser. Resetting brings back the original prices, stock, codes and team, and clears the bag, orders and account on this device.
          </p>
          <ConfirmDialog
            trigger={<Button variant="outline" className="mt-5">Reset everything</Button>}
            title="Reset everything?"
            description="The shop and the admin return to how they were on the first day, and you will be signed out. This can’t be undone."
            confirmLabel="Reset everything"
            onConfirm={() => {
              clearAllData();
              toast({ title: "Everything is back to the first day" });
            }}
          />
        </Panel>
      </div>
    </AdminPage>
  );
}
