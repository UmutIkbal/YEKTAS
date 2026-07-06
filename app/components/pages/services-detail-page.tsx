import DetailPageShell from "../detail-page-shell";

const services = [
  { title: "Personel Taşımacılığı", text: "Çalışanların vardiya ve mesai saatlerine uygun, düzenli ve verimli servis planları oluşturuyoruz.", points: ["Rota ve durak optimizasyonu", "Vardiya saatlerine uygun planlama", "Düzenli operasyon takibi"] },
  { title: "Öğrenci Taşımacılığı", text: "Öğrencilerin okula ve evlerine güvenli biçimde ulaşması için dikkatli ve düzenli servis hizmeti sunuyoruz.", points: ["Güvenlik odaklı sürüş", "Planlı durak ve saat yönetimi", "Düzenli araç kontrolleri"] },
  { title: "Turizm ve VIP Transfer", text: "Havalimanı, toplantı, özel davet ve turistik yolculuklarda konforlu, zamanında ve özenli transfer sağlıyoruz.", points: ["Özel karşılama planı", "Konforlu araç seçenekleri", "Esnek saat ve güzergâh"] },
];

export default function ServicesDetailPage() {
  return (
    <DetailPageShell eyebrow="Hizmetlerimiz" title="Her yolculuk için planlı ve güvenli çözümler" description="Bireysel ve kurumsal ihtiyaçlara göre şekillenen taşımacılık hizmetlerimizle yolculuğun her aşamasını özenle planlıyoruz." contentBackgroundImage="/services-detail-background.png" contentBackgroundAlt="Yaktaş öğrenci servisi">
      <section className="grid gap-4 sm:gap-6 lg:grid-cols-3">
        {services.map((service, index) => (
          <article key={service.title} className="rounded-3xl border border-white/20 bg-black/45 p-6 text-white shadow-xl backdrop-blur-md transition hover:-translate-y-1 hover:border-red-400/60 hover:bg-black/55 sm:rounded-[2rem] sm:p-8">
            <span className="text-sm font-semibold text-red-300">0{index + 1}</span>
            <h2 className="mt-3 text-2xl font-semibold sm:mt-4 sm:text-3xl">{service.title}</h2>
            <p className="mt-4 leading-7 text-slate-200">{service.text}</p>
            <ul className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3">
              {service.points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-slate-100"><span className="h-2 w-2 rounded-full bg-red-400" />{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section className="mt-10 rounded-3xl border border-white/20 bg-black/50 p-6 text-white shadow-xl backdrop-blur-md sm:mt-16 sm:rounded-[2rem] sm:p-8 lg:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-300">Nasıl çalışıyoruz?</p>
        <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 md:grid-cols-3">
          {[['İhtiyacı dinliyoruz', 'Yolcu sayısı, saat, rota ve araç beklentilerini birlikte belirliyoruz.'], ['Planı hazırlıyoruz', 'En uygun araç, sürücü, durak ve zaman planını oluşturuyoruz.'], ['Operasyonu izliyoruz', 'Hizmet boyunca süreci takip ediyor ve ihtiyaç halinde hızlıca destek veriyoruz.']].map(([title, text]) => (
            <article key={title}><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-slate-300">{text}</p></article>
          ))}
        </div>
      </section>
    </DetailPageShell>
  );
}
