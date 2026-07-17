import Image from "next/image";

const certificates = [
  { title: "ISO 9001:2015", subtitle: "Kalite Yönetim Sistemi", image: "/belgeler/yaktas-belgesi.png", pdf: "/belgeler/yaktas-belgesi.pdf" },
  { title: "ISO 14001:2015", subtitle: "Çevre Yönetim Sistemi", image: "/belgeler/cevre.png", pdf: "/belgeler/cevre.pdf" },
  { title: "ISO 45001:2018", subtitle: "İş Sağlığı ve Güvenliği", image: "/belgeler/is-sagligi.png", pdf: "/belgeler/is-sagligi.pdf" },
  { title: "TSE-HYB", subtitle: "Hizmet Yeterlilik Belgesi", image: "/belgeler/ts-12257.png", pdf: "/belgeler/ts-12257.pdf" },
  { title: "Yetki Belgesi", subtitle: "Servis Taşımacılığı Yetki Belgesi", image: "/belgeler/1053603.png", pdf: "/belgeler/1053603.pdf" },
];

export default function CertificatesCarousel() {
  return (
    <section className="mt-10 overflow-hidden rounded-3xl border border-red-100 bg-red-50 py-5 sm:mt-16 sm:rounded-[2rem] sm:py-8 lg:py-10">
      <div className="px-4 sm:px-8 lg:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-600">Belgelerimiz</p>
        <h2 className="mt-3 text-[1.5rem] font-semibold leading-tight sm:text-3xl">Belgeler, yetkiler ve operasyon güvencesi</h2>
        <p className="mt-4 max-w-4xl leading-7 text-slate-700 sm:mt-5 sm:text-lg sm:leading-8">Faaliyetlerimizi ilgili mevzuata ve kalite standartlarına uygun yürütüyor, yetki ve yönetim sistemi belgelerimizi düzenli olarak güncel tutuyoruz.</p>
      </div>

      <div className="certificate-marquee mt-7 overflow-hidden sm:mt-9">
        <div className="certificate-track flex w-max gap-4 px-2 hover:[animation-play-state:paused] sm:gap-6">
          {[...certificates, ...certificates].map((certificate, index) => (
            <article
              key={`${certificate.title}-${index}`}
              aria-hidden={index >= certificates.length}
              className="detail-page-certificate-card w-[82vw] max-w-[280px] shrink-0 overflow-hidden rounded-2xl border border-red-100 bg-white p-4 shadow-sm sm:w-[340px] sm:rounded-3xl sm:p-5"
            >
              <div className="relative h-52 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-80 sm:rounded-2xl">
                <Image src={certificate.image} alt={`${certificate.title} belge önizlemesi`} fill sizes="(max-width: 640px) 280px, 340px" className="object-cover object-top" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 sm:text-xl">{certificate.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{certificate.subtitle}</p>
              <a href={certificate.pdf} target="_blank" rel="noreferrer" tabIndex={index >= certificates.length ? -1 : undefined} className="mt-4 inline-flex rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700">
                Belgeyi Aç
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
