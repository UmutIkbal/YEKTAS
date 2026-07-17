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
      <div className="site-header-inner relative mx-auto flex max-w-7xl items-center justify-between px-5 py-2 sm:py-3 lg:px-8">
        <Link
          href="/#anasayfa"
          onClick={() => setIsMenuOpen(false)}
          className="site-logo flex items-center self-center leading-none"
          aria-label="Yaktaş ana sayfa"
        >
          <Image
            src="/yaktas-logo.svg"
            alt="Yaktaş"
            width={1270}
            height={520}
            priority
            className="site-logo-image block h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        <button
          type="button"
          aria-label={isMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="mobile-menu-button flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 sm:hidden"
        >
          <span className="relative block h-5 w-5">
            <span
              className={`absolute left-0 top-1 h-0.5 w-5 bg-white transition duration-300 ${
                isMenuOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />

            <span
              className={`absolute left-0 top-2.5 h-0.5 w-5 bg-white transition duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />

            <span
              className={`absolute left-0 top-4 h-0.5 w-5 bg-white transition duration-300 ${
                isMenuOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        <nav
          id="mobile-navigation"
          aria-label="Ana navigasyon"
          className={`
            absolute left-0 right-0 top-full grid overflow-hidden
            border-b border-white/15 bg-black/95
            text-sm font-medium text-slate-200 shadow-lg
            transition-[grid-template-rows,opacity] duration-300

            sm:static sm:flex sm:w-auto sm:items-center sm:justify-end
            sm:gap-4 sm:overflow-visible sm:border-0 sm:bg-transparent
            sm:shadow-none sm:opacity-100

            ${
              isMenuOpen
                ? "grid-rows-[1fr] opacity-100"
                : "pointer-events-none grid-rows-[0fr] opacity-0 sm:pointer-events-auto"
            }
          `}
        >
          <div className="flex min-h-0 flex-col gap-1 overflow-hidden px-5 py-2 sm:contents">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition hover:bg-white/10 hover:text-red-400 focus-visible:text-red-400 sm:px-0 sm:py-0 sm:hover:bg-transparent"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}