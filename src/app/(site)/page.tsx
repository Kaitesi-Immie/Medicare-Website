import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { DepartmentExplorer } from "@/components/DepartmentExplorer";
import { MarkWatermark } from "@/components/MarkWatermark";
import { Photo } from "@/components/Photo";
import { ProfilePortrait } from "@/components/ProfilePortrait";
import { QuickAccess } from "@/components/QuickAccess";
import { Reveal } from "@/components/Reveal";
import { SampleTag } from "@/components/SampleTag";
import { getActiveAnnouncements, getArticles, getDepartments, getDoctors, getServices, getSettings } from "@/lib/queries";
import { formatDate, telHref } from "@/lib/utils";

export const revalidate = 300;

export default async function HomePage() {
  const [s, services, departments, doctors, articles, announcements] = await Promise.all([
    getSettings(), getServices(), getDepartments(), getDoctors(), getArticles(), getActiveAnnouncements(),
  ]);
  const [lead, ...rest] = services.filter((sv) => sv.featured);
  const team = doctors.filter((d) => d.featured).slice(0, 3);
  const latest = articles.slice(0, 3);
  const notice = announcements[0];
  const figures = [
    { label: "Medical services", value: services.length },
    { label: "Departments", value: departments.length },
    { label: "Doctors and clinicians", value: doctors.length },
    { label: "Health articles", value: articles.length },
  ].filter((f) => f.value > 0);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <MarkWatermark className="-right-32 -top-24 h-[38rem] w-[38rem] opacity-[0.045] md:opacity-[0.07]" />
        <div className="wrap relative grid items-center gap-10 pb-36 pt-10 md:grid-cols-12 md:pb-48 md:pt-16">
          <div className="md:col-span-6">
            <h1 className="text-[2.9rem] leading-[1.03] text-indigo sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl">{s.hero_title}</h1>
            <div className="mt-7 h-1 w-16 bg-sun" aria-hidden="true" />
            <p className="lead mt-7 max-w-md">{s.hero_text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/services" className="btn btn-primary">Explore our services</Link>
              <Link href="/contact" className="btn btn-ghost">Plan your visit</Link>
            </div>
          </div>
          <div className="md:col-span-6">
            <div className="relative mx-auto w-full max-w-[34rem] md:mr-4">
              <div className="relative aspect-[4/5] animate-reveal overflow-hidden rounded-t-full bg-sky-pale">
              <Photo src={s.hero_image_url} alt="A covered walkway along the hospital wards, with lawn and palms" priority sizes="(min-width: 768px) 50vw, 100vw" position="object-[52%_50%]" />
              </div>
              <div className="absolute -bottom-10 -left-6 hidden h-44 w-44 animate-settle overflow-hidden rounded-full border-[10px] border-paper bg-sky-pale shadow-xl lg:block">
                <Photo src="/images/outreach-tent.jpg" alt="The hospital's health-camp tent at a community outreach day" sizes="176px" />
              </div>
              <span className="absolute -right-3 top-[38%] h-6 w-6 rounded-full bg-sun" aria-hidden="true" />
              <span className="absolute -right-1.5 top-[46%] h-3 w-3 rounded-full bg-indigo" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <QuickAccess s={s} />

      {notice && (
        <section aria-label="Announcement" className="wrap pt-16">
          <Reveal className="grid gap-6 border-l-4 border-sun bg-white py-6 pl-6 pr-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="flex items-center gap-3 text-sm text-ink/70">Announcement <SampleTag show={notice.is_sample} /></p>
              <h2 className="mt-1 text-2xl text-indigo">{notice.title}</h2>
              <p className="mt-2 max-w-2xl text-ink/75">{notice.message}</p>
            </div>
            {notice.link_url && <Link href={notice.link_url} className="btn btn-ghost">Find out more</Link>}
          </Reveal>
        </section>
      )}

      {/* Introduction */}
      <section className="wrap py-20 md:py-28">
        <Reveal className="grid gap-8 md:grid-cols-12">
          <h2 className="text-[1.9rem] leading-tight text-indigo md:col-span-5 md:text-5xl">{s.intro_title}</h2>
          <div className="md:col-span-6 md:col-start-7">
            <p className="lead">{s.intro_text}</p>
            <p className="mt-6"><Link href="/about" className="textlink font-medium text-indigo">About the hospital</Link></p>
          </div>
        </Reveal>
        <Reveal className="relative mt-14 aspect-[16/10] overflow-hidden bg-sky-pale md:aspect-[21/9]">
          <Photo src="/images/courtyard.jpg" alt="The hospital courtyard, with ward buildings around a paved square" sizes="100vw" position="object-[50%_62%]" />
        </Reveal>
      </section>

      {/* At a glance: real counts from the content on this site */}
      {figures.length > 0 && (
        <section className="relative overflow-hidden bg-indigo-deep py-20 text-white md:py-28">
          <MarkWatermark white className="-left-24 -top-24 h-[26rem] w-[26rem] opacity-[0.08]" />
          <div className="wrap relative">
            <h2 className="text-[1.9rem] leading-tight md:text-5xl">The hospital at a glance.</h2>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
              {figures.map((f, i) => (
                <Reveal key={f.label} delay={i * 100} className="flex flex-col-reverse justify-end">
                  <dt className="mt-3 text-white/80">{f.label}</dt>
                  <dd className="font-serif text-6xl md:text-7xl"><CountUp value={f.value} /></dd>
                </Reveal>
              ))}
            </dl>
            <p className="mt-12 text-sm text-white/70">Counted from the services, departments and profiles listed on this website.</p>
          </div>
        </section>
      )}

      {/* Department explorer */}
      {departments.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="wrap">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="max-w-2xl text-[1.9rem] leading-tight text-indigo md:text-5xl">Explore the hospital, department by department.</h2>
              <Link href="/departments" className="textlink font-medium text-indigo">All departments</Link>
            </Reveal>
            <Reveal className="mt-12"><DepartmentExplorer departments={departments} /></Reveal>
          </div>
        </section>
      )}

      {/* Featured services */}
      {lead && (
        <section className="bg-white py-20 md:py-28">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[1.9rem] text-indigo md:text-5xl">Medical services</h2>
              <Link href="/services" className="textlink font-medium text-indigo">See every service</Link>
            </div>
            <div className="mt-12 grid gap-12 md:grid-cols-12">
              <Reveal className="md:col-span-5"><Link href={`/services/${lead.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-sky-pale">
                  <Photo src={lead.image_url} alt={lead.image_alt ?? lead.title} sizes="(min-width: 768px) 40vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-5 flex items-center gap-3 text-2xl text-indigo">{lead.title} <SampleTag show={lead.is_sample} /></h3>
                <p className="mt-2 max-w-md text-ink/70">{lead.summary}</p>
              </Link></Reveal>
              <ul className="md:col-span-7">
                {rest.map((sv, i) => (
                  <Reveal as="li" delay={i * 100} key={sv.id} className="transition-colors hover:bg-paper border-t border-ink/15 first:border-t-0 md:first:border-t">
                    <Link href={`/services/${sv.slug}`} className="group grid grid-cols-[6rem_1fr] items-center gap-5 py-6 sm:grid-cols-[8rem_1fr]">
                      <div className="relative aspect-[4/3] overflow-hidden bg-sky-pale">
                        <Photo src={sv.image_url} alt={sv.image_alt ?? sv.title} sizes="128px" className="transition-transform duration-700 group-hover:scale-110" />
                      </div>
                      <div>
                        <h3 className="text-xl text-indigo group-hover:underline decoration-sky decoration-2 underline-offset-4 md:text-2xl">{sv.title}</h3>
                        <div className="mt-1"><SampleTag show={sv.is_sample} /></div>
                        <p className="mt-1 text-[0.95rem] text-ink/70">{sv.summary}</p>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Team */}
      {team.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="wrap grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="text-[1.9rem] text-indigo md:text-5xl">Our medical team</h2>
              <p className="lead mt-5">The clinicians you will meet, and the departments they work in.</p>
              <p className="mt-6"><Link href="/team" className="textlink font-medium text-indigo">Meet the team</Link></p>
            </div>
            <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-3 md:col-span-8">
              {team.map((d, i) => (
                <Reveal as="li" delay={i * 100} key={d.id}>
                  <ProfilePortrait doctor={d} />
                  <h3 className="mt-4 text-xl text-ink">{d.name}</h3>
                  <p className="text-[0.95rem] text-ink/70">{d.role}</p>
                  <div className="mt-2"><SampleTag show={d.is_sample} /></div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Health insights */}
      {latest.length > 0 && (
        <section className="bg-white py-20 md:py-28">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[1.9rem] text-indigo md:text-5xl">Health insights</h2>
              <Link href="/health-insights" className="textlink font-medium text-indigo">All articles</Link>
            </div>
            <ul className="mt-12 grid gap-10 md:grid-cols-3">
              {latest.map((a, i) => (
                <Reveal as="li" delay={i * 100} key={a.id}>
                  <Link href={`/health-insights/${a.slug}`} className="group block">
                    <div className="relative aspect-[3/2] overflow-hidden bg-sky-pale">
                      <Photo src={a.cover_url} alt={a.cover_alt ?? ""} sizes="(min-width: 768px) 33vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
                    </div>
                    <p className="mt-4 flex items-center gap-3 text-sm text-ink/70">
                      {a.category && <span>{a.category}</span>}
                      <span>{formatDate(a.published_at)}</span>
                      <SampleTag show={a.is_sample} />
                    </p>
                    <h3 className="mt-2 text-2xl text-indigo group-hover:underline decoration-sky decoration-2 underline-offset-4">{a.title}</h3>
                    <p className="mt-2 text-[0.95rem] text-ink/70">{a.excerpt}</p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="relative isolate overflow-hidden bg-indigo-deep text-white">
        <div className="absolute inset-0 -z-10 opacity-25">
          <Photo src="/images/campus-night.jpg" alt="" sizes="100vw" />
        </div>
        <MarkWatermark white className="-right-24 -top-20 h-[30rem] w-[30rem] opacity-10" />
        <div className="wrap relative py-20 md:py-28">
          <h2 className="max-w-2xl text-[1.9rem] leading-tight md:text-5xl">Questions before you visit? Speak to us.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {s.phone && (<div><p className="text-sm text-white/75">Phone</p><a href={telHref(s.phone)} className="mt-1 block font-serif text-2xl hover:text-sky">{s.phone}</a></div>)}
            {s.email && (<div><p className="text-sm text-white/75">Email</p><a href={`mailto:${s.email}`} className="mt-1 block font-serif text-2xl hover:text-sky">{s.email}</a></div>)}
            {s.address && (<div><p className="text-sm text-white/75">Address</p><p className="mt-1 font-serif text-2xl">{s.address}</p></div>)}
          </div>
          <div className="mt-10"><Link href="/contact" className="btn btn-light">Contact details and hours</Link></div>
        </div>
      </section>
    </>
  );
}
