"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { Photo } from "@/components/ui/photo";
import { SITE_IMAGES } from "@/data/site-images";
import { customerStore } from "@/lib/stores";
import { toast } from "@/lib/ui-store";
import { isEmail } from "@/lib/validation";

const signIn = (name: string, email: string, phone = "") => {
  customerStore.set({ name, email, phone, since: new Date().toISOString() });
  toast({ title: `Welcome, ${name.split(" ")[0]}`, description: "You’re in the demo account." });
};

export function SignIn() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = {
      name: name.trim().length < 2 ? "Enter a name. It can be invented." : undefined,
      email: isEmail(email) ? undefined : "Enter an email address, for example name@example.com.",
    };
    setErrors(found);
    if (!found.name && !found.email) signIn(name.trim(), email.trim());
  };

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="gutter flex flex-col justify-center pb-20 pt-32">
        <div className="mx-auto w-full max-w-md">
          <h1 className="display text-5xl sm:text-6xl">Sign in to the demo</h1>
          <p className="mt-5 text-umber">
            There are no real accounts here, so there is no password. Use any name and email. They
            stay in this browser.
          </p>
          <form noValidate onSubmit={submit} className="mt-10 space-y-5">
            <TextField
              label="Name"
              autoComplete="name"
              value={name}
              error={errors.name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              error={errors.email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button type="submit" full size="lg">
              Enter demo account
            </Button>
          </form>
          <Button
            variant="outline"
            full
            size="lg"
            className="mt-3"
            onClick={() => signIn("Ayu Larasati", "ayu@example.com", "0812 3456 7890")}
          >
            Use a sample customer
          </Button>
        </div>
      </div>
      <div className="relative hidden bg-sand lg:block">
        <Photo image={SITE_IMAGES.account} sizes="50vw" priority />
      </div>
    </div>
  );
}
