import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/PageHeading";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SampleTag } from "@/components/SampleTag";
import { getServices } from "@/lib/queries";

export const revalidate = 300;
export const metadata: Metadata = { title: "Medical services", description: "The medical services available at Medicare Hospital Mpigi." };

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHeading title="Medical services" intro="What we offer, and what to expect when you come to us." photo="/images/grounds-path.jpg" />
      <section className="wrap py-16 md:py-24">
        {services.length === 0 && <p className="text-ink/70">Services will be listed here soon.</p>}
        <ul>
          {services.map((sv) => (
            <Reveal as="li" key={sv.id} className="border-t border-ink/15 last:border-b">
              <Link href={`/services/${sv.slug}`} className="group grid items-center gap-6 py-8 md:grid-cols-12 md:gap-10">
                <div className="relative aspect-[4/3] overflow-hidden bg-sky-pale md:col-span-4">
                  <Photo src={sv.image_url} alt={sv.image_alt ?? sv.title} sizes="(min-width: 768px) 33vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="md:col-span-8">
                  <h2 className="flex flex-wrap items-center gap-3 text-3xl text-indigo group-hover:underline decoration-sky decoration-2 underline-offset-4">{sv.title} <SampleTag show={sv.is_sample} /></h2>
                  <p className="mt-3 max-w-xl text-lg text-ink/70">{sv.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
