import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { Photo } from "@/components/Photo";
import { SampleTag } from "@/components/SampleTag";
import { getSettings } from "@/lib/queries";
import { telHref } from "@/lib/utils";

export const revalidate = 300;
export const metadata: Metadata = { title: "Contact us", description: "Phone, email, address and opening hours for Medicare Hospital Mpigi." };

export default async function ContactPage() {
  const s = await getSettings();
  return (
    <>
      <PageHeading title="Contact us" intro="Call ahead, ask a question or plan your visit." photo="/images/courtyard.jpg" />
      <section className="wrap grid gap-12 py-16 md:py-24 md:grid-cols-12">
        <div className="md:col-span-6">
          {s.is_sample && <p className="mb-6"><SampleTag /> <span className="ml-2 text-sm text-ink/70">These contact details are placeholders.</span></p>}
          <dl className="divide-y divide-ink/15 border-y border-ink/15">
            {s.phone && (<div className="py-6"><dt className="text-sm text-ink/70">Phone</dt><dd className="mt-1 font-serif text-3xl text-indigo"><a href={telHref(s.phone)} className="hover:underline">{s.phone}</a></dd></div>)}
            {s.emergency_phone && (<div className="py-6"><dt className="text-sm text-ink/70">Urgent cases</dt><dd className="mt-1 font-serif text-3xl text-indigo"><a href={telHref(s.emergency_phone)} className="hover:underline">{s.emergency_phone}</a></dd></div>)}
            {s.email && (<div className="py-6"><dt className="text-sm text-ink/70">Email</dt><dd className="mt-1 font-serif text-[1.4rem] sm:text-3xl text-indigo"><a href={`mailto:${s.email}`} className="break-all hover:underline">{s.email}</a></dd></div>)}
            {s.address && (
              <div className="py-6">
                <dt className="text-sm text-ink/70">Address</dt>
                <dd className="mt-1 font-serif text-3xl text-indigo">{s.address}</dd>
                {s.map_url && <p className="mt-3"><a href={s.map_url} target="_blank" rel="noopener noreferrer" className="textlink font-medium text-indigo">Open in maps</a></p>}
              </div>
            )}
            {s.opening_hours && (<div className="py-6"><dt className="text-sm text-ink/70">Opening hours</dt><dd className="mt-1 whitespace-pre-line text-lg text-ink">{s.opening_hours}</dd></div>)}
          </dl>
          {s.facebook_url && <p className="mt-6"><a href={s.facebook_url} target="_blank" rel="noopener noreferrer" className="textlink text-indigo">Follow us on Facebook</a></p>}
        </div>
        <div className="grid gap-4 md:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden bg-sky-pale">
            <Photo src="/images/reception.jpg" alt="The hospital reception area" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div className="relative aspect-[16/9] overflow-hidden bg-sky-pale">
            <Photo src="/images/ambulance.jpg" alt="A Medicare Hospital Mpigi ambulance" sizes="(min-width: 768px) 50vw, 100vw" position="object-[50%_60%]" />
          </div>
        </div>
      </section>
    </>
  );
}
