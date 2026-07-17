const stats = [
  ["35+", "Servis aracı"],
  ["24/7", "Operasyon desteği"],
  ["%100", "Müşteri odağı"],
];

export default function HeroSection() {
  return (
    <section id="anasayfa" className="home-hero-section screen-section short-mobile-section short-mobile-hero relative flex min-h-[100svh] scroll-mt-24 items-center overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(220,38,38,0.28),_transparent_35%),linear-gradient(135deg,_#050505_0%,_#1f1f1f_45%,_#7f1d1d_100%)] px-5 pb-10 pt-32 text-white sm:scroll-mt-16 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hero-copy max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-red-300">Güvenle, Zamanında, Konforlu</p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight sm:mt-5 sm:text-5xl lg:text-6xl">Kurumsal taşımacılıkta güvenilir çözüm ortağınız.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:mt-6 sm:text-xl sm:leading-8">Öğrenci, personel ve VIP transfer ihtiyaçlarınızda güçlü filomuz ve deneyimli ekibimizle her yolculuğu güvenli, düzenli ve konforlu hale getiriyoruz.</p>
          <div className="hero-actions mt-9 flex flex-wrap gap-4">
            <a href="#iletisim" className="group relative inline-flex overflow-hidden rounded-full p-[1px] shadow-lg shadow-red-950/30 transition hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <span aria-hidden="true" className="absolute inset-[-100%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_0deg,#ef4444,#000000,#ef4444,#000000,#ef4444)] motion-reduce:animate-none" />
              <span className="relative  rounded-full bg-white px-6 py-3 font-medium text-slate-900 transition group-hover:bg-slate-100">Bize Ulaşın</span>
            </a>
            <a href="#hizmetler" className="rounded-full border border-white/40 px-6 py-3 font-medium transition hover:bg-white/10">Hizmetlerimizi İnceleyin</a>
          </div>
        </div>
        <div className="hero-stats rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md sm:p-6">
          <div className="rounded-[1.5rem] bg-slate-950/70 p-5 sm:p-7">
            <p className="text-sm text-red-300">Güvenli yolculuğun adı</p>
            <h2 className="mt-2 text-3xl font-semibold">35 araçlık güçlü filo</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {stats.map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-3 sm:p-4">
                  <p className="text-xl font-semibold sm:text-2xl">{value}</p>
                  <p className="mt-1 text-xs text-slate-300 sm:text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
