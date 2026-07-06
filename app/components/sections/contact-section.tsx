export default function ContactSection() {
  return (
    <section id="iletisim" className="screen-section short-mobile-section short-mobile-contact flex min-h-[100svh] scroll-mt-24 items-center bg-gradient-to-br from-black via-zinc-950 to-red-950 px-5 py-20 text-white sm:scroll-mt-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-300">İletişim</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Bize ulaşın, size en uygun çözümü sunalım.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">Telefon, WhatsApp, e-posta veya doğrudan adresimiz üzerinden hızlıca iletişime geçebilirsiniz.</p>
          <div className="contact-links mt-8 space-y-3">
            <a href="tel:+905550363236" className="flex justify-between rounded-2xl border border-white/15 bg-white/5 px-5 py-4 transition hover:border-red-400"><span>Telefon</span><strong>0555 036 32 36</strong></a>
            <a href="https://wa.me/905550363236" target="_blank" rel="noreferrer" className="flex justify-between rounded-2xl border border-white/15 bg-white/5 px-5 py-4 transition hover:border-red-400"><span>WhatsApp</span><strong>Hemen yazın</strong></a>
            <a href="mailto:İnfo@yaktasturizm.com" className="flex flex-wrap justify-between gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 transition hover:border-red-400"><span>E-posta</span><strong>İnfo@yaktasturizm.com</strong></a>
            <a href="https://www.instagram.com/yaktasturizm?utm_source=qr" target="_blank" rel="noreferrer" className="flex justify-between rounded-2xl border border-white/15 bg-white/5 px-5 py-4 transition hover:border-red-400"><span>Instagram</span><strong>@yaktasturizm</strong></a>
          </div>
          <p className="mt-7 text-slate-300"><strong className="text-white">Adres:</strong> Firüzköy Mah. Ali Gülmez Cad. No:94/A Avcılar / İstanbul</p>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-2xl">
          <iframe
            title="Yaktaş Konum"
            src="https://maps.google.com/maps?q=Fir%C3%BCzk%C3%B6y%20Mahallesi%20Ali%20G%C3%BClmez%20Caddesi%20No%2094A%20Avc%C4%B1lar%20%C4%B0stanbul&z=16&iwloc=near&output=embed"
            className="h-[420px] w-full border-0 lg:h-full lg:min-h-[520px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
