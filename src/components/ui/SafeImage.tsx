"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { TeaFallbackArt } from "./Ornament";

type SafeImageProps = Omit<ImageProps, "alt" | "onError"> & { alt: string };

/**
 * next/image that swaps to a local illustrated fallback if the remote photo
 * fails, so a broken-image icon is never shown. Containers should also carry
 * a parchment background so loading states look intentional.
 */
export function SafeImage({ alt, className, ...props }: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);
  const failed = failedSrc !== null && failedSrc === props.src;

  if (failed) {
    return <TeaFallbackArt className="absolute inset-0" label={alt || undefined} />;
  }

  return (
    <Image
      alt={alt}
      className={className}
      onError={() => setFailedSrc(props.src)}
      {...props}
    />
  );
}
