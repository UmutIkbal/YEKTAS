const services = [
  {
    title: "Personel Taşımacılığı",
    description:
      "Kuruluşların günlük ulaşım ihtiyaçlarını zamanında ve güvenli şekilde karşılıyoruz.",
  },
  {
    title: "Öğrenci Taşımacılığı",
    description:
      "Okul ve kampüs transferlerinde güvenli, düzenli ve konforlu servis çözümleri sunuyoruz.",
  },
  {
    title: "Gezi ve Transfer",
    description:
      "Özel turlar, şirket organizasyonları ve grup gezilerinde esnek rota seçenekleri sunuyoruz.",
  },
  {
    title: "Özel Transfer Hizmetleri",
    description:
      "İhtiyaçlarınıza göre kişiselleştirilmiş ve özenle planlanmış yolculuk deneyimleri sağlıyoruz.",
  },
];

const stats = [
  { value: "35+", label: "Servis Aracı" },
  { value: "24/7", label: "Operasyon Desteği" },
  { value: "100%", label: "Müşteri Memnuniyeti" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_35%),linear-gradient(135deg,_#0f172a_0%,_#1e3a8a_50%,_#0f766e_100%)] text-white">
        <div className="mx-auto flex max-w-7xl flex-col px-6 py-6 lg:px-8">
          <header className="flex flex-wrap items-center justify-between rounded-full border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md">
            <div className="text-xl font-semibold tracking-wide">Gelir Turizm</div>
            <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-100/90">
              <a href="#hakkimizda" className="transition hover:text-white">
                Hakkımızda
              </a>
              <a href="#hizmetler" className="transition hover:text-white">
                Hizmetler
              </a>
              <a href="#iletisim" className="transition hover:text-white">
                İletişim
              </a>
            </nav>
          </header>

          <div className="grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-cyan-200">
                Her rotada güçlü ve güvenli taşımacılık
              </p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Konforlu ve zamanında taşımacılık hizmeti
              </h1>
              <p className="mt-6 max-w-xl text-lg text-slate-200 sm:text-xl">
                Personel, öğrenci ve özel transfer ihtiyaçlarınız için deneyimli ekiplerimizle yanınızdayız.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#iletisim"
                  className="rounded-full bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-100"
                >
                  Bize Ulaşın
                </a>
                <a
                  href="#hizmetler"
                  className="rounded-full border border-white/40 px-6 py-3 font-medium text-white transition hover:bg-white/10"
                >
                  Hizmetlerimizi İnceleyin
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
              <div className="rounded-[1.5rem] bg-slate-950/70 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-cyan-200">Güvenli yolculuğun adı</p>
                    <h2 className="mt-2 text-2xl font-semibold">35 araçlık güçlü filo</h2>
                  </div>
                  <div className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
                    Hızlı Rezervasyon
                  </div>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <p className="text-3xl font-semibold">35+</p>
                    <p className="mt-1 text-sm text-slate-300">Servis aracı</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <p className="text-3xl font-semibold">24/7</p>
                    <p className="mt-1 text-sm text-slate-300">Yolculuk desteği</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-3 lg:px-8">
        {stats.map((item) => (
          <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-semibold text-slate-900">{item.value}</p>
            <p className="mt-2 text-slate-600">{item.label}</p>
          </div>
        ))}
      </section>

      <section id="hakkimizda" className="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-16">
        <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Hakkımızda</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Güvenli, konforlu ve zamanında ulaşımın adresi</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Gelir Turizm, personel, öğrenci ve özel transfer taşımacılığı alanında güvenli ve konforlu ulaşım çözümleri sunmak amacıyla kurulmuştur. Yılların tecrübesiyle her yolculuğu kusursuz bir deneyime dönüştürüyoruz.
          </p>
        </div>

        <div className="flex flex-col justify-center rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Neden bizi seçmelisiniz?</p>
          <ul className="mt-6 space-y-4 text-slate-700">
            <li className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-600" />
              Deneyimli sürücüler ve düzenli bakım yapılan araç filosu
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-600" />
              Zamanında ulaşım ve esnek rota planlaması
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-600" />
              Müşteri memnuniyetini ön planda tutan profesyonel hizmet anlayışı
            </li>
          </ul>
        </div>
      </section>

      <section id="hizmetler" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Hizmetlerimiz</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">İhtiyaçlarınıza uygun taşımacılık çözümleri</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article key={service.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 h-12 w-12 rounded-2xl bg-cyan-50" />
              <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-3 text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="iletisim" className="mx-auto max-w-7xl px-6 pb-16 pt-6 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-r from-slate-900 to-cyan-800 p-8 text-white shadow-xl lg:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Bize Ulaşın</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Zamanında, konforlu ve güvenli ulaşım için bizimle iletişime geçin.</h2>
            </div>
            <a href="mailto:info@gelirturizm.com" className="rounded-full bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-100">
              info@gelirturizm.com
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-semibold text-slate-900">Gelir Turizm</p>
            <p>Yakuplu Mh. Hürriyet Bulv. Yakuplu Plaza A Blok No:131/30 Beylikdüzü – İstanbul</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="mailto:info@gelirturizm.com" className="transition hover:text-slate-900">Email</a>
            <a href="tel:+902128757995" className="transition hover:text-slate-900">+90 212 875 79 95</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
