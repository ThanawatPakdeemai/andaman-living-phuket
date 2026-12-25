"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { useI18n } from "@/i18n/use-i18n";

export function PropertyImage({ src, alt, ...props }: Omit<ImageProps,"src"|"onError"> & { src: string }) {
  const { t } = useI18n();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc === src;
  const source = failed ? "/images/logo.avif" : src;
  // Sheet-provided HTTPS images are fetched directly by the viewer, never by the image optimizer.
  return <Image {...props} src={source} alt={failed ? t.list.noPhoto : alt} unoptimized={source.startsWith("https://")} onError={() => setFailedSrc(src)} />;
}
