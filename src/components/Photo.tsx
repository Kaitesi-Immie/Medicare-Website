import Image from "next/image";
import { cn } from "@/lib/utils";

interface PhotoProps {
  src: string | null | undefined;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Tailwind object-position utility, e.g. "object-[60%_40%]" */
  position?: string;
}

function isOptimisable(src: string) {
  if (src.startsWith("/")) return true;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return Boolean(base && src.startsWith(base));
}

/** Fills its parent (which must be `relative` and sized). Falls back to a quiet placeholder. */
export function Photo({ src, alt, sizes = "(min-width: 1024px) 50vw, 100vw", priority, className, position }: PhotoProps) {
  if (!src) {
    return <div className={cn("absolute inset-0 bg-sky-pale", className)} role="img" aria-label={alt || "Photo to be added"} />;
  }
  if (!isOptimisable(src)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className={cn("absolute inset-0 h-full w-full object-cover", position, className)} />;
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", position, className)} />;
}
