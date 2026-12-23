import Image from "next/image";
import { cn } from "@/lib/utils";

/** The logo symbol as a large, slowly turning background. The parent must be `relative overflow-hidden`. */
export function MarkWatermark({ white = false, still = false, className }: { white?: boolean; still?: boolean; className: string }) {
  return (
    <Image
      src={white ? "/brand/logo-ghost-white.png" : "/brand/logo-ghost.png"}
      alt="" aria-hidden="true" width={512} height={512}
      className={cn("pointer-events-none absolute max-w-none select-none", !still && "animate-drift", className)}
    />
  );
}
