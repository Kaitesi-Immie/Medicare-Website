import { MarkWatermark } from "./MarkWatermark";
import { Photo } from "./Photo";

/** Shared heading band for inner pages. The arch photo is decorative and shows on desktop only. */
export function PageHeading({ title, intro, photo, position }: { title: string; intro?: string; photo: string; position?: string }) {
  return (
    <header className="relative overflow-hidden bg-sky-pale">
      <MarkWatermark className="-right-20 -top-24 h-[22rem] w-[22rem] opacity-[0.13]" />
      <div className="wrap relative flex items-end justify-between gap-12">
        <div className="py-14 md:py-20">
          <h1 className="max-w-4xl text-[2.6rem] leading-[1.03] text-indigo sm:text-6xl lg:text-7xl xl:text-8xl">{title}</h1>
          <div className="mt-7 h-1 w-16 bg-sun" aria-hidden="true" />
          {intro && <p className="lead mt-6 max-w-2xl">{intro}</p>}
        </div>
        <div className="relative mt-12 hidden aspect-[4/5] w-60 shrink-0 overflow-hidden rounded-t-full bg-indigo-soft lg:block xl:w-64">
          <Photo src={photo} alt="" sizes="256px" position={position} />
        </div>
      </div>
    </header>
  );
}
