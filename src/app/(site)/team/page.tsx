import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { Photo } from "@/components/Photo";
import { ProfilePortrait } from "@/components/ProfilePortrait";
import { Reveal } from "@/components/Reveal";
import { SampleTag } from "@/components/SampleTag";
import { getDoctors } from "@/lib/queries";

export const revalidate = 300;
export const metadata: Metadata = { title: "Our medical team", description: "Meet the clinicians at Medicare Hospital Mpigi." };

export default async function TeamPage() {
  const doctors = await getDoctors();
  return (
    <>
      <PageHeading title="Our medical team" intro="The people who look after you, and how to recognise their areas of care." photo="/images/outreach-team.jpg" position="object-[45%_50%]" />
      <div className="wrap pt-16 md:pt-20">
        <div className="relative aspect-[16/9] overflow-hidden bg-sky-pale md:aspect-[21/9]">
          <Photo src="/images/outreach-clinician.jpg" alt="A clinician in a white coat standing in a health camp tent" sizes="100vw" position="object-[50%_30%]" />
        </div>
      </div>
      <section className="wrap py-16 md:py-24">
        {doctors.length === 0 && <p className="text-ink/70">Profiles will be added soon.</p>}
        <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d, i) => (
            <Reveal as="li" delay={(i % 4) * 100} key={d.id}>
              <ProfilePortrait doctor={d} />
              <h2 className="mt-5 text-2xl text-ink">{d.name}</h2>
              <p className="text-indigo">{d.role}</p>
              {d.department && <p className="text-sm text-ink/70">{d.department}</p>}
              {d.bio && <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/75">{d.bio}</p>}
              <div className="mt-3"><SampleTag show={d.is_sample} /></div>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
