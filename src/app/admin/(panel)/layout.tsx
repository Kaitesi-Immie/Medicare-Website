import { AdminNav } from "@/components/admin/AdminNav";
import { Logo } from "@/components/Logo";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="md:grid md:min-h-screen md:grid-cols-[15rem_1fr]">
      <aside className="bg-ink px-4 py-4 md:px-5 md:py-8">
        <div className="mb-4 hidden md:block"><Logo light /></div>
        <p className="mb-4 hidden truncate px-3 text-sm text-white/55 md:block">{user.email}</p>
        <AdminNav />
      </aside>
      <main className="min-w-0 px-5 py-8 md:px-12 md:py-12">{children}</main>
    </div>
  );
}
