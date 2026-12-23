import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { Prose } from "@/components/Prose";
import { SampleTag } from "@/components/SampleTag";
import { getArticle, getArticles } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const revalidate = 300;
type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { title: a.title, description: a.excerpt, type: "article", images: a.cover_url ? [a.cover_url] : undefined },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = await getArticle((await params).slug);
  if (!a) notFound();
  return (
    <article className="pb-24 pt-12 md:pt-16">
      <div className="wrap">
        <Link href="/health-insights" className="textlink text-sm text-ink/70">All articles</Link>
        <header className="mt-8 max-w-3xl">
          <p className="flex items-center gap-3 text-sm text-ink/70">{a.category && <span>{a.category}</span>}<span>{formatDate(a.published_at)}</span><SampleTag show={a.is_sample} /></p>
          <h1 className="mt-3 text-4xl leading-[1.08] text-indigo sm:text-6xl">{a.title}</h1>
          <p className="lead mt-5">{a.excerpt}</p>
        </header>
        <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-sky-pale">
          <Photo src={a.cover_url} alt={a.cover_alt ?? ""} priority sizes="(min-width: 1216px) 1216px, 100vw" />
        </div>
        <div className="mt-12"><Prose text={a.body} /></div>
        <p className="mt-12 max-w-[62ch] border-t border-ink/15 pt-5 text-sm text-ink/70">
          This article is general information and does not replace advice from a clinician. If you are unwell, visit the hospital.
        </p>
      </div>
    </article>
  );
}
