"use client";

import { X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Dialog } from "radix-ui";
import type { ReactNode } from "react";
import { EASE } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

interface OverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

function Scrim() {
  return (
    <Dialog.Overlay forceMount asChild>
      <m.div
        className="fixed inset-0 z-50 bg-ink/45"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
      />
    </Dialog.Overlay>
  );
}

export function CloseButton({ className, label = "Close" }: { className?: string; label?: string }) {
  return (
    <Dialog.Close
      aria-label={label}
      className={cn(
        "group grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300 hover:bg-ink/5",
        className,
      )}
    >
      <X className="size-5 stroke-[1.25] transition-transform duration-500 ease-atelier group-hover:rotate-90" />
    </Dialog.Close>
  );
}

const SIDES = {
  right: { panel: "inset-y-0 right-0 h-dvh w-full max-w-[28rem]", from: { x: "100%" }, to: { x: 0 } },
  left: { panel: "inset-y-0 left-0 h-dvh w-full max-w-[28rem]", from: { x: "-100%" }, to: { x: 0 } },
  top: { panel: "inset-x-0 top-0 max-h-dvh", from: { y: "-100%" }, to: { y: 0 } },
} as const;

/** A panel that slides in from an edge: the bag, menu, filters and search. */
export function Drawer({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
  side = "right",
  hideHeader,
}: OverlayProps & { side?: keyof typeof SIDES; hideHeader?: boolean }) {
  const { panel, from, to } = SIDES[side];
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Scrim />
            <Dialog.Content
              forceMount
              asChild
              {...(description ? {} : { "aria-describedby": undefined })}
            >
              <m.div
                className={cn("fixed z-50 flex flex-col bg-ivory outline-none", panel, className)}
                initial={from}
                animate={to}
                exit={from}
                transition={{ duration: 0.65, ease: EASE }}
              >
                <div
                  className={cn(
                    "flex items-center justify-between gap-4 border-b py-3 pl-6 pr-3",
                    hideHeader && "sr-only",
                  )}
                >
                  <Dialog.Title className="font-serif text-xl">{title}</Dialog.Title>
                  {!hideHeader && <CloseButton />}
                </div>
                {description && (
                  <Dialog.Description className="sr-only">{description}</Dialog.Description>
                )}
                {children}
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

/** A centred dialog. On phones it rises from the bottom edge instead. */
export function Modal({ open, onOpenChange, title, description, children, className }: OverlayProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Scrim />
            <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
              <Dialog.Content
                forceMount
                asChild
                {...(description ? {} : { "aria-describedby": undefined })}
              >
                <m.div
                  className={cn(
                    "no-scrollbar pointer-events-auto relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain bg-ivory outline-none",
                    className,
                  )}
                  initial={{ opacity: 0, y: 48 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <Dialog.Title className="sr-only">{title}</Dialog.Title>
                  {description && (
                    <Dialog.Description className="sr-only">{description}</Dialog.Description>
                  )}
                  {children}
                </m.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
