import Image from "next/image";
import mark from "../../public/brand/logo-mark.png";
import markWhite from "../../public/brand/logo-mark-white.png";
import wordmark from "../../public/brand/logo-wordmark.png";
import wordmarkWhite from "../../public/brand/logo-wordmark-white.png";
import { cn } from "@/lib/utils";

/** The symbol beside its lettering. `light` uses the white files, for dark backgrounds. */
export function Logo({ light = false, large = false }: { light?: boolean; large?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image src={light ? markWhite : mark} alt="" sizes="64px" priority={!light} className={cn("w-auto", large ? "h-16" : "h-[3.25rem]")} />
      <Image src={light ? wordmarkWhite : wordmark} alt="Medicare Hospital Mpigi" sizes="128px" priority={!light} className={cn("w-auto", large ? "h-[3.75rem]" : "h-12")} />
    </span>
  );
}
