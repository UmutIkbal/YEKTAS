import Link from "next/link";

const fleetFeatures = [
  { title: "Konforlu iç mekan", text: "Yolculuk boyunca rahat ve düzenli bir deneyim sunan araçlarla hizmet veriyoruz." },
  { title: "Güvenlik odaklı", text: "Düzenli bakım, güvenlik kontrolleri ve profesyonel sürücü standartları uyguluyoruz." },
  { title: "Esnek seçenekler", text: "Öğrenci, personel, VIP ve grup taşımacılığı için doğru araç profilini belirliyoruz." },
  { title: "Zamanında operasyon", text: "Planlı rota yönetimi ve hızlı ekibimizle taşımacılık süreçlerini kesintisiz yürütüyoruz." },
];

export default function FleetSection() {
  return (
    <section id="filo" className="screen-section short-mobile-section flex min-h-[100svh] scroll-mt-24 items-center bg-[linear-gradient(135deg,#fff_0%,#f8fafc_55%,#fee2e2_100%)] px-5 py-20 sm:scroll-mt-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-600">Araç Filosu</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Modern, güvenli ve her ihtiyaca hazır</h2>
          </div>
          <p className="text-lg leading-8 text-slate-600">Düzenli bakım ve güvenlik kontrolleriyle her zaman hazır olan 35 araçlık filomuz, öğrencilerden kurumsal firmalara kadar geniş bir kullanıcı kitlesine uygun çözümler sunar.</p>
        </div>
        <div className="no-scrollbar mt-9 flex gap-4 overflow-x-auto sm:mt-12 md:grid md:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {fleetFeatures.map((feature) => (
            <article key={feature.title} className="min-w-[82%] rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm md:min-w-0 md:p-7">
              <div className="mb-6 h-2 w-14 rounded-full bg-red-600" />
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{feature.text}</p>
            </article>
          ))}
        </div>
        <Link href="/arac-filosu" className="section-detail-link mt-10 inline-flex rounded-full bg-slate-950 px-6 py-3 font-medium text-white transition hover:bg-red-700">Filoyu Detaylı İncele</Link>
      </div>
    </section>
  );
}
