import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/Logo";
import { hasSupabase } from "@/lib/supabase/public";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
      <Logo />
      <h1 className="mt-10 text-4xl text-indigo">Website admin</h1>
      <p className="mt-2 text-ink/70">Sign in to update the hospital website.</p>
      {!hasSupabase() && (
        <p role="status" className="mt-6 border-l-4 border-sun bg-white px-4 py-3 text-sm">
          The database is not connected yet, so sign-in is switched off. Add the Supabase keys to <code>.env.local</code> and restart the site.
        </p>
      )}
      <LoginForm />
    </main>
  );
}
