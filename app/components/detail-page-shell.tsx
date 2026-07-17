import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import SiteFooter from "./sections/site-footer";
import SiteHeader from "./sections/site-header";

type DetailPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  contentBackgroundImage?: string;
  contentBackgroundAlt?: string;
  children: ReactNode;
};

export default function DetailPageShell({ eyebrow, title, description, contentBackgroundImage, contentBackgroundAlt = "", children }: DetailPageShellProps) {
  return (
    <main className="detail-page-shell min-h-screen overflow-x-clip bg-slate-50 text-slate-900">
      <SiteHeader />
      <section className="detail-page-hero bg-gradient-to-br from-black via-zinc-950 to-red-950 px-4 pb-10 pt-24 text-white sm:px-6 sm:pb-16 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300 sm:text-sm sm:tracking-[0.3em]">{eyebrow}</p>
          <h1 className="mt-3 max-w-4xl text-[1.75rem] font-semibold leading-tight sm:mt-4 sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">{description}</p>
          <Link href="/#iletisim" className="detail-page-cta mt-6 inline-flex rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 sm:mt-8 sm:px-6 sm:py-3 sm:text-base">Bizimle İletişime Geçin</Link>
        </div>
      </section>
      <div className={`relative overflow-hidden ${contentBackgroundImage ? "bg-slate-950 text-white" : ""}`}>
        {contentBackgroundImage ? (
          <>
            <Image src={contentBackgroundImage} alt={contentBackgroundAlt} fill sizes="100vw" className="scale-105 object-cover object-center blur-[2px]" />
            <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-slate-950/60 to-red-950/70" />
          </>
        ) : null}
        <div className="detail-page-content relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-24">{children}</div>
      </div>
      <SiteFooter showOnMobile />
    </main>
  );
}
