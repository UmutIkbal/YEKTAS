"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const navItems = [
  { href: "/#anasayfa", label: "Ana Sayfa" },
  { href: "/#kurumsal", label: "Kurumsal" },
  { href: "/#hizmetler", label: "Hizmetlerimiz" },
  { href: "/#filo", label: "Araç Filosu" },
  { href: "/#iletisim", label: "İletişim" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-black/80 text-white shadow-lg backdrop-blur-xl">
      <div className="site-header-inner mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2.5 sm:flex-nowrap sm:gap-3 sm:py-3 lg:px-8">
        <Link href="/#anasayfa" onClick={() => setIsMenuOpen(false)} className="site-logo inline-flex rounded-xl py-1" aria-label="Yaktaş ana sayfa">
          <Image src="/yaktas-logo.svg" alt="Yaktaş" width={1270} height={515} priority className="site-logo-image h-8 w-auto sm:h-9" />
        </Link>

        <button
          type="button"
          aria-label={isMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="mobile-menu-button flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 sm:hidden"
        >
          <span className={`h-0.5 w-5 bg-white transition ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-white transition ${isMenuOpen ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-white transition ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>

        <nav
          id="mobile-navigation"
          aria-label="Ana navigasyon"
          className={`grid w-full overflow-hidden text-sm font-medium text-slate-200 transition-[grid-template-rows,opacity] duration-300 sm:flex sm:w-auto sm:items-center sm:justify-end sm:gap-4 sm:overflow-visible sm:opacity-100 ${isMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="flex min-h-0 flex-col gap-1 overflow-hidden pb-2 pt-1 sm:contents">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className="rounded-xl px-3 py-2.5 transition hover:bg-white/10 hover:text-red-400 focus-visible:text-red-400 sm:px-0 sm:py-0 sm:hover:bg-transparent">
              {item.label}
            </Link>
          ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
