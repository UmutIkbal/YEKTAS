# Yaktaş Kurumsal Web Sitesi

Yaktaş'ın personel ve öğrenci taşımacılığı, VIP transfer, araç kiralama ve filo hizmetlerini tanıtan responsive kurumsal web sitesi.

## Özellikler

- Tek sayfalık ana tanıtım akışı
- Kurumsal, hizmetler ve araç filosu için detay sayfaları
- Mobil hamburger menü
- Telefon, WhatsApp ve e-posta bağlantıları
- Google Maps konum gösterimi
- Mobil ve masaüstüne uyumlu responsive tasarım
- Route bazlı SEO metadata
- Statik olarak üretilebilen Next.js sayfaları

## Teknolojiler

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Route Yapısı

| Route | Açıklama |
| --- | --- |
| `/` | Ana tanıtım sayfası |
| `/kurumsal` | Misyon, vizyon ve kurumsal değerler |
| `/hizmetlerimiz` | Tüm taşımacılık hizmetlerinin detayları |
| `/arac-filosu` | Filo özellikleri ve operasyon bilgileri |

## Kurulum

Gereksinimler:

- Node.js 20 veya üzeri
- npm

Projeyi kurup geliştirme sunucusunu başlatın:

```bash
npm install
npm run dev
```

Ardından [http://localhost:3000](http://localhost:3000) adresini açın.

## Komutlar

```bash
npm run dev    # Geliştirme sunucusu
npm run lint   # ESLint kontrolü
npm run build  # Production derlemesi
npm run start  # Production sunucusu
```

## Proje Yapısı

```text
app/
├── components/
│   ├── pages/          # Detay route'larının sayfa bileşenleri
│   ├── sections/       # Ana sayfadaki bağımsız bölümler
│   └── detail-page-shell.tsx
├── arac-filosu/
├── hizmetlerimiz/
├── kurumsal/
├── globals.css
├── layout.tsx
└── page.tsx
```

Route dosyaları metadata ve ilgili sayfa bileşenini içerir. Görsel içerikler `app/components/pages`, ana sayfa bölümleri ise `app/components/sections` altında tutulur.

## Ortam Değişkenleri

Projenin mevcut hali herhangi bir API anahtarı veya ortam değişkeni gerektirmez. `.env*` dosyaları güvenlik amacıyla Git dışında tutulur.

## Production

```bash
npm run build
npm run start
```

Production derlemesi tüm route'ları statik içerik olarak üretir.
