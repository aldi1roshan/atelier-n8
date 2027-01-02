"use client";

import { Check, Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { SelectField, TextField } from "@/components/ui/field";
import { Drawer } from "@/components/ui/overlays";
import { ALL_PERMISSIONS, PERMISSIONS, ROLES, grantStore, initials, record, teamStore, toggleGrant, useStaff, type Role, type StaffMember } from "@/lib/admin/staff";
import { toast } from "@/lib/ui-store";
import { cn } from "@/lib/utils";
import { isEmail } from "@/lib/validation";
import { AdminPage, Panel } from "./ui";

const ROLE_KEYS = Object.keys(ROLES) as Role[];

export function TeamAdmin() {
  const team = teamStore.use();
  const me = useStaff();
  const grants = grantStore.use();
  const [adding, setAdding] = useState(false);

  const update = (member: StaffMember, patch: Partial<StaffMember>, text: string) => {
    teamStore.set((all) => all.map((m) => (m.id === member.id ? { ...m, ...patch } : m)));
    record(text, "/admin/team");
    toast({ title: text });
  };
  const groups = [...new Set(ALL_PERMISSIONS.map((p) => PERMISSIONS[p].group))];

  return (
    <AdminPage
      title="Team and roles"
      need="team.manage"
      actions={<Button size="sm" onClick={() => setAdding(true)}><Plus /> Add a person</Button>}
    >
      <div className="grid gap-4">
        <Panel flush title="People">
          <ul>
            {team.map((member) => {
              const self = member.id === me?.id;
              return (
                <li key={member.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t px-5 py-4 sm:px-7">
                  <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center rounded-full bg-sand text-xs font-medium", !member.active && "opacity-50")}>{initials(member.name)}</span>
                  <span className="min-w-0 flex-1 leading-snug">
                    <span className="block font-medium">{member.name}{self && <span className="font-normal text-umber"> (you)</span>}</span>
                    <span className="block break-all text-sm text-umber">{member.active ? member.email : "No access"}</span>
                  </span>
                  {self ? (
                    <span className="text-umber">{ROLES[member.role].name}</span>
                  ) : (
                    <span className="flex items-center gap-2 max-sm:w-full">
                      <select
                        aria-label={`Role of ${member.name}`}
                        value={member.role}
                        onChange={(e) => {
                          const role = e.target.value as Role;
                          update(member, { role }, `${member.name} is now ${ROLES[role].name.toLowerCase()}`);
                        }}
                        className="h-10 flex-1 border border-ink/20 bg-paper px-3 text-sm hover:border-ink/45"
                      >
                        {ROLE_KEYS.map((r) => <option key={r} value={r}>{ROLES[r].name}</option>)}
                      </select>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="px-3"
                        onClick={() => update(member, { active: !member.active }, member.active ? `${member.name} no longer has access` : `${member.name} has access again`)}
                      >
                        {member.active ? "Remove access" : "Give access"}
                      </Button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel flush title="What each role can do" aside="Tick or untick to change a role">
          <div className="overflow-x-auto">
            <table className="w-full min-w-180">
              <thead>
                <tr className="align-bottom">
                  <th scope="col" className="w-1/4 px-5 pb-4 sm:px-7"><span className="sr-only">Permission</span></th>
                  {ROLE_KEYS.map((r) => (
                    <th key={r} scope="col" className="w-[18%] px-3 pb-4 text-left align-top font-normal">
                      <span className="block font-medium">{ROLES[r].name}</span>
                      <span className="mt-1 block text-sm leading-snug text-umber">{ROLES[r].summary}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              {groups.map((group) => (
                <tbody key={group} className="border-t">
                  <tr><th scope="rowgroup" colSpan={5} className="px-5 pb-1 pt-4 text-left font-serif font-normal italic text-umber sm:px-7">{group}</th></tr>
                  {ALL_PERMISSIONS.filter((p) => PERMISSIONS[p].group === group).map((p) => (
                    <tr key={p} className="hover:bg-ivory/70">
                      <th scope="row" className="px-5 py-1 text-left font-normal sm:px-7">{PERMISSIONS[p].label}</th>
                      {ROLE_KEYS.map((r) => (
                        <td key={r} className="px-3 py-1">
                          {r === "owner" ? (
                            <span className="flex h-10 items-center"><Check aria-label="Always" className="size-4 stroke-[1.5]" /></span>
                          ) : (
                            <label className="flex h-10 w-10 cursor-pointer items-center">
                              <input type="checkbox" className="size-4 accent-ink" aria-label={`${ROLES[r].name}: ${PERMISSIONS[p].label}`} checked={grants[r].includes(p)} onChange={() => {
                                record(`${ROLES[r].name}: “${PERMISSIONS[p].label}” ${grants[r].includes(p) ? "removed" : "added"}`, "/admin/team");
                                toggleGrant(r, p);
                              }} />
                            </label>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </Panel>
      </div>
      <Drawer open={adding} onOpenChange={setAdding} title="Add a person"><AddPerson onDone={() => setAdding(false)} /></Drawer>
    </AdminPage>
  );
}

function AddPerson({ onDone }: { onDone: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("care");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const save = (event: FormEvent) => {
    event.preventDefault();
    const address = email.trim().toLowerCase();
    const found: typeof errors = {};
    if (name.trim().length < 2) found.name = "Enter their name.";
    if (!isEmail(address)) found.email = "Enter a valid email address.";
    else if (teamStore.get().some((m) => m.email === address)) found.email = "Somebody already uses this address.";
    setErrors(found);
    if (found.name || found.email) return;
    teamStore.set((all) => [...all, { id: crypto.randomUUID(), name: name.trim(), email: address, role, active: true }]);
    record(`${name.trim()} joined as ${ROLES[role].name.toLowerCase()}`, "/admin/team");
    toast({ title: `${name.trim()} added`, description: "They can now sign in on this device." });
    onDone();
  };

  return (
    <form noValidate onSubmit={save} className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-6 overflow-y-auto p-6">
        <TextField label="Name" value={name} error={errors.name} onChange={(e) => setName(e.target.value)} />
        <TextField label="Email" type="email" value={email} error={errors.email} onChange={(e) => setEmail(e.target.value)} />
        <SelectField label="Role" value={role} hint={ROLES[role].summary} onChange={(e) => setRole(e.target.value as Role)} options={ROLE_KEYS.map((r) => ({ value: r, label: ROLES[r].name }))} />
      </div>
      <div className="flex gap-3 border-t p-5">
        <Button type="submit" className="flex-1">Add to the team</Button>
        <Button variant="outline" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  );
}
