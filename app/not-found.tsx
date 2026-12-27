import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";

export default function NotFound() {
  return (
    <EmptyState
      className="min-h-[90svh] justify-center pt-32"
      title="This door has no number"
      action={
        <>
          <Button asChild>
            <Link href="/">Return home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/shop">View everything</Link>
          </Button>
        </>
      }
    >
      The page you’re looking for has moved, or it never existed.
    </EmptyState>
  );
}
