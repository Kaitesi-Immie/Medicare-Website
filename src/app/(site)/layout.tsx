import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSettings } from "@/lib/queries";
import { SITE_URL } from "@/lib/utils";

export const revalidate = 300;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();

  const jsonLd = s.is_sample
    ? null
    : {
        "@context": "https://schema.org",
        "@type": "Hospital",
        name: s.hospital_name,
        url: SITE_URL,
        telephone: s.phone || undefined,
        email: s.email || undefined,
        address: s.address || undefined,
      };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-indigo">
        Skip to content
      </a>
      {s.is_sample && (
        <p className="bg-ink px-5 py-2 text-center text-sm text-white/85">
          Design preview with sample content. The hospital&rsquo;s own details will replace it.
        </p>
      )}
      <Header phone={s.phone} />
      <main id="main">{children}</main>
      <Footer s={s} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
    </>
  );
}
