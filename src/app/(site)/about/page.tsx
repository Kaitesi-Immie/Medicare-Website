import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { Photo } from "@/components/Photo";
import { Prose } from "@/components/Prose";
import { Reveal } from "@/components/Reveal";
import { SampleTag } from "@/components/SampleTag";
import { getSettings } from "@/lib/queries";

export const revalidate = 300;
export const metadata: Metadata = { title: "About us", description: "Who Medicare Hospital Mpigi is, and what patients can expect when they visit." };

export default async function AboutPage() {
  const s = await getSettings();
  const gallery = [
    { src: "/images/grounds-path.jpg", alt: "A paved path through the hospital grounds", pos: "object-[50%_55%]" },
    { src: "/images/courtyard-mango.jpg", alt: "The courtyard with a mango tree and ward buildings", pos: "" },
    { src: "/images/veranda.jpg", alt: "A shaded veranda running along the wards", pos: "" },
  ];
  return (
    <>
      <PageHeading title="About Medicare Hospital Mpigi" intro={s.tagline} photo="/images/courtyard.jpg" />
      <section className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-7">
          {s.is_sample && <p className="mb-6"><SampleTag /> <span className="ml-2 text-sm text-ink/70">This story is a placeholder until the hospital supplies its own.</span></p>}
          <Prose text={s.about_text} />
        </div>
        <Reveal className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-sky-pale">
            <Photo src="/images/outreach-team.jpg" alt="Hospital staff gathered outdoors at a community health camp" sizes="(min-width: 768px) 40vw, 100vw" position="object-[45%_50%]" />
          </div>
          <p className="mt-3 text-sm text-ink/70">Hospital staff at a community health camp.</p>
        </Reveal>
      </section>
      <section className="bg-white py-20 md:py-28" aria-labelledby="campus">
        <div className="wrap">
          <h2 id="campus" className="text-3xl text-indigo md:text-4xl">Around the campus</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal as="li" delay={i * 100} key={g.src} className="relative aspect-[4/5] overflow-hidden bg-sky-pale">
                <Photo src={g.src} alt={g.alt} sizes="(min-width: 768px) 33vw, 100vw" position={g.pos} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
