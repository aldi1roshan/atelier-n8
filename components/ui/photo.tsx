"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

interface PhotoProps {
  image: ImageAsset;
  sizes: string;
  className?: string;
  /** Load eagerly and skip the fade, for anything above the fold. */
  priority?: boolean;
  quality?: 75 | 85;
  decorative?: boolean;
}

/** Fills its positioned parent. A warm tone holds the space, so nothing shifts. */
export function Photo({ image, sizes, className, priority, quality = 75, decorative }: PhotoProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      src={image.src}
      alt={decorative ? "" : image.alt}
      fill
      sizes={sizes}
      quality={quality}
      preload={priority}
      loading={priority ? "eager" : "lazy"}
      onLoad={() => setLoaded(true)}
      style={{ objectPosition: image.position }}
      className={cn(
        "object-cover",
        !priority && "transition-opacity duration-700 ease-atelier",
        !priority && !loaded && "opacity-0",
        className,
      )}
    />
  );
}
