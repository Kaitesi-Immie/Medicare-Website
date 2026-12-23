import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { Photo } from "@/components/Photo";
import { Prose } from "@/components/Prose";
import { Reveal } from "@/components/Reveal";
import { SampleTag } from "@/components/SampleTag";
import { getDepartments } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const revalidate = 300;
export const metadata: Metadata = { title: "Departments", description: "The departments of Medicare Hospital Mpigi." };

export default async function DepartmentsPage() {
  const departments = await getDepartments();
  return (
    <>
      <PageHeading title="Departments" intro="Each department has its own team and space, working together around the patient." photo="/images/courtyard-mango.jpg" />
      <div>
        {departments.length === 0 && <p className="wrap py-20 text-ink/70">Departments will be listed here soon.</p>}
        {departments.map((d, i) => (
          <section key={d.id} id={d.slug} className={cn("scroll-mt-20 py-14 md:py-20", i % 2 === 0 ? "bg-white" : "bg-paper")}>
            <div className="wrap grid items-center gap-10 md:grid-cols-12 md:gap-16">
              <Reveal className={cn("relative aspect-[4/3] overflow-hidden bg-sky-pale md:col-span-6", i % 2 === 1 && "md:order-2")}>
                <Photo src={d.image_url} alt={d.image_alt ?? d.name} sizes="(min-width: 768px) 50vw, 100vw" />
              </Reveal>
              <Reveal delay={100} className="md:col-span-6">
                <h2 className="flex flex-wrap items-center gap-3 text-4xl text-indigo">{d.name} <SampleTag show={d.is_sample} /></h2>
                <p className="lead mt-4">{d.summary}</p>
                {d.body && <div className="mt-5"><Prose text={d.body} /></div>}
              </Reveal>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
