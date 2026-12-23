import type { Doctor } from "@/lib/types";
import { Photo } from "./Photo";

function initials(name: string) {
  return name.replace(/^Dr\.?\s+/i, "").split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

/** Arch-topped portrait, or the person's initials when there is no photo. */
export function ProfilePortrait({ doctor }: { doctor: Doctor }) {
  return (
    <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-t-full bg-indigo-soft font-serif text-6xl text-indigo">
      {doctor.photo_url
        ? <Photo src={doctor.photo_url} alt={`Portrait of ${doctor.name}`} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
        : <span aria-hidden="true">{initials(doctor.name)}</span>}
    </div>
  );
}
