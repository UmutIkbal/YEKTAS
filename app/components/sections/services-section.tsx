import Link from "next/link";

const services = [
  { title: "Personel Taşımacılığı", description: "Şirketlerin çalışanları için düzenli, güvenli ve zamanında ulaşım çözümleri sunuyoruz." },
  { title: "Öğrenci Taşımacılığı", description: "Okul servisleri ve öğrenci transferlerinde güvenli, düzenli ve özenli bir ulaşım deneyimi sunuyoruz." },
  { title: "Turizm ve VIP Transfer", description: "İş toplantıları, özel davetler ve turistik transferlerde ayrıcalıklı hizmet anlayışıyla yanınızdayız." },
  { title: "Araç Kiralama", description: "İhtiyacınıza göre esnek, bakımlı ve güvenilir araç seçenekleriyle yolculuğunuzu kolaylaştırıyoruz." },
];

export default function ServicesSection() {
  return (
    <section id="hizmetler" className="screen-section short-mobile-section flex min-h-[100svh] scroll-mt-24 items-center bg-slate-950 px-5 py-20 text-white sm:scroll-mt-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-400">Hizmetlerimiz</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Her ihtiyaca uygun taşımacılık çözümleri</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">Her yolculukta güven, konfor ve dakiklik ilkelerimizden sapmadan hizmet veriyoruz.</p>
        </div>
        <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto sm:mt-10 md:grid md:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {services.map((service, index) => (
            <article key={service.title} className="group min-w-[82%] rounded-[1.5rem] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-red-500/50 hover:bg-white/10 md:min-w-0 md:p-7">
              <span className="text-sm font-semibold text-red-400">0{index + 1}</span>
              <h3 className="mt-5 text-2xl font-semibold">{service.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{service.description}</p>
            </article>
          ))}
        </div>
        <Link href="/hizmetlerimiz" className="section-detail-link mt-8 inline-flex rounded-full bg-red-600 px-6 py-3 font-medium text-white transition hover:bg-red-700">
          Tüm Hizmetleri İncele
        </Link>
      </div>
    </section>
  );
}
