export default function SiteFooter({ showOnMobile = false }: { showOnMobile?: boolean }) {
  return (
    <footer className={`${showOnMobile ? "block" : "hidden sm:block"} border-t border-white/10 bg-black px-5 py-6 text-sm text-slate-400 sm:px-6 lg:px-8`}>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Yaktaş. Tüm hakları saklıdır.</p>
        <a href="#anasayfa" className="transition hover:text-white">Yukarı dön ↑</a>
      </div>
    </footer>
  );
}
