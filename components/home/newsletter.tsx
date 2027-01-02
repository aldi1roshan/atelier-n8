"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/motion/reveal";
import { subscribe } from "@/lib/inbox";
import { isEmail } from "@/lib/validation";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!isEmail(email)) {
      setError("Enter a valid email address, for example name@example.com.");
      return;
    }
    setError("");
    subscribe(email);
    setDone(true);
  };

  return (
    <section aria-labelledby="newsletter-title" className="bg-beige">
      <div className="gutter grid gap-12 py-24 *:min-w-0 lg:grid-cols-2 lg:items-end lg:py-32">
        <Reveal>
          <h2 id="newsletter-title" className="display text-[clamp(2.5rem,5vw,5.5rem)]">
            Letters from the workroom
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          {done ? (
            <div role="status" className="fade-up border-t border-ink pt-6">
              <p className="font-serif text-2xl">Thank you for joining us.</p>
              <p className="mt-2 text-umber">
                There is always a seat for you at the table.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="mb-8 max-w-md">
                One letter a month: what is on the table, who is making it, and first access to
                numbered editions.
              </p>
              <label htmlFor="newsletter-email" className="text-sm font-medium">
                Email address
              </label>
              <div className="flex items-center border-b border-ink">
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="name@example.com"
                  aria-invalid={error ? true : undefined}
                  aria-describedby="newsletter-note"
                  className="h-15 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-umber/70"
                />
                <button
                  type="submit"
                  className="group flex h-15 items-center gap-3 pl-4 font-medium"
                >
                  Subscribe
                  <ArrowRight className="size-4.5 stroke-[1.5] transition-transform duration-500 ease-atelier group-hover:translate-x-1.5" />
                </button>
              </div>
              <p
                id="newsletter-note"
                role={error ? "alert" : undefined}
                className={error ? "mt-3 text-sm text-alert" : "mt-3 text-sm text-umber"}
              >
                {error || "One letter a month, never more."}
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
