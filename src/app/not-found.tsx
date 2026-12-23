import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-[60vh] flex-col items-start justify-center py-24">
      <Link href="/" className="mb-14"><Logo /></Link>
      <h1 className="text-5xl text-indigo">We couldn&rsquo;t find that page.</h1>
      <p className="lead mt-5 max-w-md">It may have moved or been unpublished. Start again from the home page.</p>
      <Link href="/" className="btn btn-primary mt-8">Go to the home page</Link>
    </main>
  );
}
