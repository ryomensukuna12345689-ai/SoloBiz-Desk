import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream-100 px-5 py-20 text-center">
      <Logo />
      <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-moss-700">404</p>
      <h1 className="h2 mt-3 text-ink-950">This page is not here.</h1>
      <p className="mt-3 max-w-md text-[13.5px] leading-6 text-ink-500">
        The link may be old, or the page may have moved. The free tools and the home page are still in place.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2">
        <Link href="/" className="btn-primary btn-sm">Home</Link>
        <Link href="/tools" className="btn-secondary btn-sm">Free tools <ArrowRight size={13} /></Link>
      </div>
    </div>
  );
}
