import DetailPageShell from "../detail-page-shell";

const features = [
  { title: "Periyodik bakım", text: "Araçlarımızın mekanik ve güvenlik kontrollerini düzenli bakım programlarıyla takip ediyoruz." },
  { title: "Temizlik ve konfor", text: "Her operasyona temiz, düzenli ve yolculuk konforunu destekleyen araçlarla çıkıyoruz." },
  { title: "Doğru kapasite", text: "Yolcu sayısı, rota ve hizmet türüne göre en uygun kapasitedeki aracı planlıyoruz." },
  { title: "Deneyimli sürücüler", text: "Sürüş disiplini, iletişim ve güvenlik standartlarına önem veren ekiplerle çalışıyoruz." },
  { title: "Rota planlama", text: "Trafik, duraklar ve hareket saatlerini değerlendirerek verimli güzergâhlar oluşturuyoruz." },
  { title: "Operasyon desteği", text: "Planlanan yolculukları takip ediyor, değişen ihtiyaçlara hızlı çözümler üretiyoruz." },
];

export default function FleetDetailPage() {
  return (
    <DetailPageShell eyebrow="Araç Filosu" title="35 araçlık güçlü ve bakımlı filo" description="Öğrenci servisinden kurumsal personel taşımacılığına, VIP transferden grup yolculuklarına kadar farklı ihtiyaçlara uygun araçlarla hizmet veriyoruz." contentBackgroundImage="/fleet-detail-background.png" contentBackgroundAlt="Yaktaş araç filosu">
      <section className="grid gap-5 sm:gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div className="rounded-3xl border border-white/20 bg-black/45 p-6 text-white shadow-xl backdrop-blur-md sm:rounded-[2rem] sm:p-8 lg:p-12">
          <p className="text-5xl font-semibold sm:text-6xl">35+</p>
          <h2 className="mt-3 text-2xl font-semibold sm:mt-4 sm:text-3xl">Her operasyona uygun araç seçeneği</h2>
          <p className="mt-4 leading-7 text-slate-300 sm:mt-5 sm:text-lg sm:leading-8">Filomuzu hizmet türüne, yolcu kapasitesine ve rota koşullarına göre planlayarak güvenli ve konforlu yolculuklar sunuyoruz.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-2xl border border-white/20 bg-black/45 p-5 text-white shadow-xl backdrop-blur-md sm:rounded-3xl sm:p-6">
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-200">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-white/20 bg-black/45 p-6 text-white shadow-xl backdrop-blur-md sm:mt-16 sm:rounded-[2rem] sm:p-8 lg:p-10">
        <h2 className="text-2xl font-semibold sm:text-3xl">Araç seçiminde nelere dikkat ediyoruz?</h2>
        <p className="mt-4 max-w-4xl leading-7 text-slate-200 sm:mt-5 sm:text-lg sm:leading-8">Yolcu sayısı, bagaj ihtiyacı, yolculuk süresi, güzergâh koşulları ve talep edilen konfor seviyesi birlikte değerlendirilir. Böylece gereğinden büyük ya da yetersiz araç yerine operasyon için doğru çözüm sunulur.</p>
      </section>
    </DetailPageShell>
  );
}
