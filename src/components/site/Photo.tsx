import { cn } from "@/lib/utils";

import type { SiteImage } from "./images";

interface PhotoProps {
  image: SiteImage;
  alt: string;
  /** The `sizes` attribute: how wide the photo is shown at each breakpoint. */
  sizes: string;
  className?: string;
  /** True only for the photo a visitor sees first. */
  priority?: boolean;
}

export function Photo({ image, alt, sizes, className, priority = false }: PhotoProps) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={cn("size-full object-cover", className)}
    />
  );
}
