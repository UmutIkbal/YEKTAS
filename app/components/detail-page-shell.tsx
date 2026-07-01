import Link from "next/link";
import type { ReactNode } from "react";
import SiteFooter from "./sections/site-footer";
import SiteHeader from "./sections/site-header";

type DetailPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export default function DetailPageShell({ eyebrow, title, description, children }: DetailPageShellProps) {
  return (
    <main className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900">
      <SiteHeader />
      <section className="bg-gradient-to-br from-black via-zinc-950 to-red-950 px-5 pb-12 pt-28 text-white sm:px-6 sm:pb-16 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300 sm:text-sm sm:tracking-[0.3em]">{eyebrow}</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight sm:mt-4 sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">{description}</p>
          <Link href="/#iletisim" className="mt-6 inline-flex rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 sm:mt-8 sm:px-6 sm:py-3 sm:text-base">Bizimle İletişime Geçin</Link>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">{children}</div>
      <SiteFooter showOnMobile />
    </main>
  );
}
