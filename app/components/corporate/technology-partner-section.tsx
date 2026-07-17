const features = [
  {
    title: "Anlık Konum Takibi",
    text: "Filomuzdaki araçların konumlarını operasyon süresince anlık olarak izleyerek süreçleri daha kontrollü yönetiyoruz.",
  },
  {
    title: "Rota ve Hız Kontrolü",
    text: "İzlenen güzergâhları ve hız verilerini takip ederek planlanan rotalara ve güvenli sürüş standartlarına uyumu destekliyoruz.",
  },
  {
    title: "Duraklama Kayıtları",
    text: "Araçların duraklama noktaları ve bekleme süreleri üzerinden operasyon akışını daha şeffaf biçimde değerlendiriyoruz.",
  },
  {
    title: "Detaylı Raporlama",
    text: "Geçmiş yolculuk verilerini raporlayarak filo performansını analiz ediyor ve hizmet kalitemizi sürekli geliştiriyoruz.",
  },
];

export default function TechnologyPartnerSection() {
  return (
    <section className="mt-10 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-red-950 p-5 text-white shadow-xl sm:mt-16 sm:rounded-[2rem] sm:p-8 lg:p-10">
      <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-300">Teknoloji İş Ortağımız</p>
          <h2 className="mt-4 text-[1.5rem] font-semibold leading-tight sm:text-4xl">Arvento ile filomuz her an kontrol altında</h2>
          <p className="mt-5 leading-7 text-slate-300 sm:text-lg sm:leading-8">Arvento araç takip altyapısıyla filomuzu anlık veriler üzerinden takip ediyor; güvenlik, dakiklik ve operasyon verimliliğini teknolojiyle destekliyoruz.</p>
          <a href="https://arvento.com/arac-takip-nedir/" target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20">
            Arvento’yu İncele
          </a>
        </div>

        <div className="detail-page-feature-grid grid gap-3 sm:grid-cols-2 sm:gap-4">
          {features.map((feature) => (
            <article key={feature.title} className="detail-page-feature-card rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:p-5">
              <div className="mb-4 h-1.5 w-10 rounded-full bg-red-500" />
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
