"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { Wordmark } from "@/components/ui/wordmark";
import { SITE_IMAGES } from "@/data/site-images";
import { ROLES, initials, sessionStore, teamStore } from "@/lib/admin/staff";
import { toast } from "@/lib/ui-store";

export function StaffSignIn() {
  const team = teamStore.use().filter((member) => member.active);
  return (
    <main id="main" className="grid min-h-svh lg:grid-cols-[1.1fr_1fr]">
      <div className="relative hidden bg-sand lg:block">
        <Photo image={SITE_IMAGES.aboutRoom} sizes="55vw" priority />
      </div>
      <div className="flex flex-col px-5 py-8 sm:px-12 lg:px-16">
        <Link href="/" aria-label="Back to the shop" className="self-start">
          <Wordmark className="text-xl" />
        </Link>
        <div className="my-auto w-full max-w-lg py-12">
          <h1 className="display text-5xl sm:text-6xl">Good to see you</h1>
          <p className="mt-4 text-umber">Choose your name to open the house.</p>
          <ul className="mt-10 border-t border-ink/25">
            {team.map((member) => (
              <li key={member.id} className="border-b border-ink/25">
                <button
                  type="button"
                  onClick={() => {
                    sessionStore.set(member.id);
                    toast({ title: `Welcome, ${member.name.split(" ")[0]}` });
                  }}
                  className="group flex w-full items-center gap-4 py-4 text-left transition-[padding] duration-500 ease-atelier hover:pl-3"
                >
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-beige text-sm font-medium">
                    {initials(member.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{member.name}</span>
                    <span className="block text-sm text-umber">{ROLES[member.role].name}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-5 shrink-0 stroke-[1.25] transition-transform duration-500 ease-atelier group-hover:translate-x-1" />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-umber">
          A concept store by SHANCORE. People and figures are illustrative.
        </p>
      </div>
    </main>
  );
}
