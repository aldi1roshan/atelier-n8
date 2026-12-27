"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { AlertDialog } from "radix-ui";
import { useState, type ReactElement } from "react";
import { Button } from "./button";

interface ConfirmDialogProps {
  trigger: ReactElement;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
}

export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  onConfirm,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AnimatePresence>
        {open && (
          <AlertDialog.Portal forceMount>
            <AlertDialog.Overlay forceMount asChild>
              <m.div
                className="fixed inset-0 z-[60] bg-ink/45"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AlertDialog.Overlay>
            <div className="pointer-events-none fixed inset-0 z-[60] grid place-items-center p-5">
              <AlertDialog.Content forceMount asChild>
                <m.div
                  className="pointer-events-auto w-full max-w-md bg-ivory p-7 outline-none sm:p-9"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.4 }}
                >
                  <AlertDialog.Title className="display text-3xl">{title}</AlertDialog.Title>
                  <AlertDialog.Description className="mt-4 text-umber">
                    {description}
                  </AlertDialog.Description>
                  <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <AlertDialog.Cancel asChild>
                      <Button variant="outline">{cancelLabel}</Button>
                    </AlertDialog.Cancel>
                    <AlertDialog.Action asChild onClick={onConfirm}>
                      <Button>{confirmLabel}</Button>
                    </AlertDialog.Action>
                  </div>
                </m.div>
              </AlertDialog.Content>
            </div>
          </AlertDialog.Portal>
        )}
      </AnimatePresence>
    </AlertDialog.Root>
  );
}
