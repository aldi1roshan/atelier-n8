"use client";

import { X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useEffect } from "react";
import { dismissToast, useUI, type ToastMessage } from "@/lib/ui-store";

function Toast({ toast }: { toast: ToastMessage }) {
  useEffect(() => {
    const timer = setTimeout(() => dismissToast(toast.id), 4800);
    return () => clearTimeout(timer);
  }, [toast.id]);

  const action = toast.action;
  return (
    <m.li
      className="pointer-events-auto flex items-start gap-4 bg-ink py-4 pl-5 pr-3 text-ivory shadow-[0_18px_50px_-18px_rgb(26_23_20/0.6)]"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.3 } }}
    >
      <div className="min-w-0 flex-1 py-0.5">
        <p className="font-medium leading-snug">{toast.title}</p>
        {toast.description && <p className="mt-1 text-sm text-beige">{toast.description}</p>}
        {action &&
          (action.href ? (
            <Link
              href={action.href}
              onClick={() => dismissToast(toast.id)}
              className="link-line mt-2 inline-block text-sm"
            >
              {action.label}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                action.onClick?.();
                dismissToast(toast.id);
              }}
              className="link-line mt-2 inline-block text-sm"
            >
              {action.label}
            </button>
          ))}
      </div>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => dismissToast(toast.id)}
        className="grid size-8 shrink-0 place-items-center text-beige transition-colors hover:text-ivory"
      >
        <X className="size-4 stroke-[1.5]" />
      </button>
    </m.li>
  );
}

export function Toaster() {
  const { toasts } = useUI();
  return (
    <ol
      aria-live="polite"
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[70] flex flex-col gap-3 sm:left-auto sm:right-6 sm:bottom-6 sm:w-90"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </ol>
  );
}
