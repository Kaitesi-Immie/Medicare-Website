import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/PageHeading";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SampleTag } from "@/components/SampleTag";
import { getArticles } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const revalidate = 300;
export const metadata: Metadata = { title: "Health insights", description: "Practical health information from Medicare Hospital Mpigi." };

export default async function InsightsPage() {
  const articles = await getArticles();
  const [first, ...others] = articles;
  return (
    <>
      <PageHeading title="Health insights" intro="Practical, plain-language information for patients and families." photo="/images/veranda.jpg" />
      <section className="wrap py-16 md:py-24">
        {!first && <p className="text-ink/70">Articles will be published here soon.</p>}
        {first && (
          <Link href={`/health-insights/${first.slug}`} className="group grid gap-8 md:grid-cols-12 md:items-center md:gap-12">
            <div className="relative aspect-[3/2] overflow-hidden bg-sky-pale md:col-span-7">
              <Photo src={first.cover_url} alt={first.cover_alt ?? ""} sizes="(min-width: 768px) 58vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <div className="md:col-span-5">
              <p className="flex items-center gap-3 text-sm text-ink/70">{first.category && <span>{first.category}</span>}<span>{formatDate(first.published_at)}</span><SampleTag show={first.is_sample} /></p>
              <h2 className="mt-3 text-4xl leading-tight text-indigo group-hover:underline decoration-sky decoration-2 underline-offset-4">{first.title}</h2>
              <p className="lead mt-4">{first.excerpt}</p>
            </div>
          </Link>
        )}
        {others.length > 0 && (
          <ul className="mt-16 grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-2 lg:grid-cols-3">
            {others.map((a, i) => (
              <Reveal as="li" delay={(i % 3) * 100} key={a.id}>
                <Link href={`/health-insights/${a.slug}`} className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden bg-sky-pale">
                    <Photo src={a.cover_url} alt={a.cover_alt ?? ""} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <p className="mt-4 flex items-center gap-3 text-sm text-ink/70">{a.category && <span>{a.category}</span>}<span>{formatDate(a.published_at)}</span><SampleTag show={a.is_sample} /></p>
                  <h2 className="mt-2 text-2xl text-indigo group-hover:underline decoration-sky decoration-2 underline-offset-4">{a.title}</h2>
                  <p className="mt-2 text-[0.95rem] text-ink/70">{a.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
