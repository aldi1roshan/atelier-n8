"use client";

import { useEffect } from "react";
import { recordView } from "@/lib/stores";

export function RecordView({ productId }: { productId: string }) {
  useEffect(() => recordView(productId), [productId]);
  return null;
}
