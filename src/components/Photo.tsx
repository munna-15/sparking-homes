"use client";

import { useState } from "react";
import Image from "next/image";

type PhotoProps = {
  /** Path inside /public, e.g. "/images/hero.jpg". Leave empty to show a placeholder. */
  src?: string;
  alt: string;
  /** Text shown on the placeholder so you know which photo goes here. */
  label: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function Photo({ src, alt, label, className = "", priority = false, sizes = "(min-width: 1024px) 33vw, 100vw" }: PhotoProps) {
  // If the file is missing or fails to load, fall back to the labelled placeholder instead of a broken image.
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-photo ${className}`}>
      {src && !failed ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" onError={() => setFailed(true)} />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center p-3 text-center text-xs font-semibold tracking-wide text-photo-ink"
        >
          {label}
        </span>
      )}
    </div>
  );
}
