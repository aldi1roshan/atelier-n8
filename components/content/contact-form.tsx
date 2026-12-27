"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { SelectField, TextAreaField, TextField } from "@/components/ui/field";
import { isEmail } from "@/lib/validation";

const TOPICS = ["A product", "Sizing and fit", "An order", "Repairs and care", "Press"].map((t) => ({
  value: t,
  label: t,
}));

const EMPTY = { name: "", email: "", topic: "", message: "" };
type Values = typeof EMPTY;

export function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [sent, setSent] = useState(false);

  const bind = (key: keyof Values) => ({
    name: key,
    value: values[key],
    error: errors[key],
    onChange: (e: { target: { value: string } }) => {
      setValues({ ...values, [key]: e.target.value });
      setErrors({ ...errors, [key]: undefined });
    },
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found: Partial<Values> = {};
    if (values.name.trim().length < 2) found.name = "Enter your name.";
    if (!isEmail(values.email)) found.email = "Enter a valid email address.";
    if (!values.topic) found.topic = "Choose a topic.";
    if (values.message.trim().length < 10) found.message = "Write at least a sentence.";
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="fade-up bg-paper p-8 sm:p-12">
        <h2 className="display text-4xl">Thank you, {values.name.trim().split(" ")[0]}.</h2>
        <p className="mt-4 max-w-md text-umber">
          In a live store, your message would now be with client care. This is a demo, so it was not
          sent or saved.
        </p>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => {
            setValues(EMPTY);
            setSent(false);
          }}
        >
          Write another message
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid content-start gap-5 sm:grid-cols-2">
      <TextField label="Name" autoComplete="name" {...bind("name")} />
      <TextField label="Email" type="email" autoComplete="email" {...bind("email")} />
      <SelectField
        label="What is it about?"
        placeholder="Choose a topic"
        options={TOPICS}
        className="sm:col-span-2"
        {...bind("topic")}
      />
      <TextAreaField label="Message" rows={6} className="sm:col-span-2" {...bind("message")} />
      <div className="sm:col-span-2">
        <Button type="submit" size="lg">
          Send message
        </Button>
        <p className="mt-4 text-sm text-umber">Demo form. Messages are not delivered.</p>
      </div>
    </form>
  );
}
