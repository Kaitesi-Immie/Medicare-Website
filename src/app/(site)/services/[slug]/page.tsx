import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { Prose } from "@/components/Prose";
import { SampleTag } from "@/components/SampleTag";
import { getService, getServices, getSettings } from "@/lib/queries";
import { telHref } from "@/lib/utils";

export const revalidate = 300;
type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sv = await getService((await params).slug);
  return sv ? { title: sv.title, description: sv.summary } : {};
}

export default async function ServicePage({ params }: Props) {
  const [sv, s] = await Promise.all([getService((await params).slug), getSettings()]);
  if (!sv) notFound();
  return (
    <article className="wrap pb-24 pt-12 md:pt-16">
      <Link href="/services" className="textlink text-sm text-ink/70">All services</Link>
      <div className="mt-8 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <h1 className="text-5xl leading-[1.05] text-indigo">{sv.title}</h1>
          <div className="mt-3"><SampleTag show={sv.is_sample} /></div>
          <p className="lead mt-6">{sv.summary}</p>
          <div className="mt-8"><Prose text={sv.body} /></div>
          {s.phone && (
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={telHref(s.phone)} className="btn btn-primary">Call {s.phone}</a>
              <Link href="/contact" className="btn btn-ghost">Visiting information</Link>
            </div>
          )}
        </div>
        <div className="md:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-sky-pale">
            <Photo src={sv.image_url} alt={sv.image_alt ?? sv.title} priority sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </div>
    </article>
  );
}
