import DetailPageShell from "../detail-page-shell";

const values = [
  { title: "Güvenlik", text: "Araç, sürücü ve rota süreçlerini yolculuk öncesinden tamamlanana kadar düzenli olarak kontrol ederiz." },
  { title: "Dakiklik", text: "Planlı hareket saatleri ve alternatif rota hazırlıklarıyla operasyonların zamanında ilerlemesini sağlarız." },
  { title: "Şeffaf iletişim", text: "Müşterilerimizi operasyonun her aşamasında bilgilendirir, ihtiyaçlara hızlı ve açık yanıt veririz." },
  { title: "Sürdürülebilir kalite", text: "Araç bakımı, ekip eğitimi ve hizmet değerlendirmeleriyle standartlarımızı sürekli geliştiririz." },
];

export default function CorporateDetailPage() {
  return (
    <DetailPageShell eyebrow="Kurumsal" title="Güven üzerine kurulu taşımacılık anlayışı" description="Yaktaş olarak öğrenci, personel ve özel transfer operasyonlarını güvenlik, dakiklik ve müşteri memnuniyeti ilkeleriyle yönetiyoruz.">
      <section className="grid gap-5 sm:gap-8 lg:grid-cols-2">
        <article className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl sm:rounded-[2rem] sm:p-8 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-300">Misyonumuz</p>
          <h2 className="mt-3 text-2xl font-semibold sm:mt-4 sm:text-3xl">Her yolculukta güvenilir bir çözüm ortağı olmak</h2>
          <p className="mt-4 leading-7 text-slate-300 sm:mt-5 sm:text-lg sm:leading-8">Müşterilerimizin ulaşım ihtiyaçlarını doğru planlama, bakımlı araçlar ve deneyimli ekiplerle karşılayarak güvenli ve konforlu bir hizmet sunmak.</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:rounded-[2rem] sm:p-8 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-600">Vizyonumuz</p>
          <h2 className="mt-3 text-2xl font-semibold sm:mt-4 sm:text-3xl">Taşımacılıkta örnek gösterilen marka olmak</h2>
          <p className="mt-4 leading-7 text-slate-600 sm:mt-5 sm:text-lg sm:leading-8">Teknolojiyi ve operasyon deneyimini bir araya getirerek güvenilir, yenilikçi ve sürdürülebilir taşımacılık çözümleri geliştirmek.</p>
        </article>
      </section>
      <section className="mt-10 sm:mt-16">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-600">Değerlerimiz</p>
        <h2 className="mt-3 text-2xl font-semibold sm:text-4xl">Hizmetimizin temelini oluşturan ilkeler</h2>
        <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2 xl:grid-cols-4">
          {values.map((value) => (
            <article key={value.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-7">
              <h3 className="text-xl font-semibold">{value.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{value.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-red-100 bg-red-50 p-6 sm:mt-16 sm:rounded-[2rem] sm:p-8 lg:p-10">
        <h2 className="text-2xl font-semibold sm:text-3xl">Belgeler, yetkiler ve operasyon güvencesi</h2>
        <p className="mt-4 max-w-4xl leading-7 text-slate-700 sm:mt-5 sm:text-lg sm:leading-8">Faaliyetlerimizi ilgili mevzuata uygun şekilde yürütür; araç bakım kayıtları, sürücü kontrolleri, sigorta süreçleri ve operasyon planlarını düzenli olarak takip ederiz. Her hizmet öncesinde ihtiyaca uygun araç ve rota değerlendirmesi yaparız.</p>
      </section>
    </DetailPageShell>
  );
}
