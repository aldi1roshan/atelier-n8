"use client";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <EmptyState
      className="min-h-[90svh] justify-center pt-32"
      title="A stitch came loose"
      action={<Button onClick={reset}>Try again</Button>}
    >
      This page didn’t load properly. Your bag and wishlist are safe.
    </EmptyState>
  );
}
