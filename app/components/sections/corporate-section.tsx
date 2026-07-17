import Link from "next/link";

export default function CorporateSection() {
  return (
    <section id="kurumsal" className="home-corporate-section screen-section short-mobile-section flex min-h-[100svh] scroll-mt-24 items-center px-5 py-20 sm:scroll-mt-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="corporate-main-card rounded-[2rem] bg-gradient-to-br from-black via-zinc-900 to-red-900 p-6 text-white shadow-xl sm:p-8 lg:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-300">Kurumsal</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Yolculukları güvenli ve düzenli hale getiriyoruz.</h2>
          <p className="mt-4 leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">Yaktaş, öğrenci, personel ve VIP transfer hizmetlerinde yılların deneyimiyle güvenli, konforlu ve zamanında taşımacılık sunar. Kalite ve müşteri memnuniyetini her operasyonun merkezinde tutarız.</p>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-xl font-semibold">Belgelerimiz ve Yetkilerimiz</h3>
            <p className="mt-2 text-slate-300">Mevzuata uygun operasyon, düzenli araç bakımı, sürücü kontrolü ve takip edilen hizmet kalitesi süreçleriyle çalışıyoruz.</p>
          </div>
          <Link href="/kurumsal" className="section-detail-link mt-6 inline-flex rounded-full bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-red-50">
            Kurumsal Detayları İncele
          </Link>
        </div>
        <div className="corporate-side-grid no-scrollbar flex gap-4 overflow-x-auto sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-1">
          <article className="corporate-side-card min-w-[85%] rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:min-w-0 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-600">Misyonumuz</p>
            <h3 className="mt-3 text-2xl font-semibold">Her rotada yüksek standart</h3>
            <p className="mt-4 leading-7 text-slate-600">Müşterilerimizin güvenli, düzenli ve konforlu ulaşım ihtiyaçlarını en yüksek standartlarda karşılamak. Her yolculukta güven veren, çözüm odaklı ve sürdürülebilir bir hizmet deneyimi sunmak.</p>
          </article>
          <article className="corporate-side-card min-w-[85%] rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:min-w-0 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-600">Vizyonumuz</p>
            <h3 className="mt-3 text-2xl font-semibold">Güvenilir ve sürdürülebilir</h3>
            <p className="mt-4 leading-7 text-slate-600">Taşımacılık sektöründe inovatif ve sürdürülebilir hizmet anlayışını sürekli geliştirmek. Teknoloji ve operasyon gücümüzle sektörde örnek gösterilen güvenilir bir marka olmak.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
