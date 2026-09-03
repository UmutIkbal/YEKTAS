import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yaktasturizm.com"),
  title: {
    default: "Yaktaş | Güvenli ve Konforlu Taşımacılık",
    template: "%s | Yaktaş",
  },
  description: "İstanbul'da güvenli ve konforlu personel taşımacılığı, öğrenci servisi ve VIP transfer hizmetleri.",
  applicationName: "Yaktaş",
  keywords: ["Yaktaş", "personel taşımacılığı", "öğrenci servisi", "VIP transfer", "İstanbul taşımacılık", "Avcılar servis taşımacılığı"],
  authors: [{ name: "Yaktaş", url: "https://yaktasturizm.com" }],
  creator: "Yaktaş",
  publisher: "Yaktaş",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
    shortcut: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Yaktaş",
    title: "Yaktaş | Güvenli ve Konforlu Taşımacılık",
    description: "İstanbul'da personel taşımacılığı, öğrenci servisi ve VIP transfer çözümleri.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Yaktaş | Güvenli ve Konforlu Taşımacılık",
    description: "İstanbul'da personel taşımacılığı, öğrenci servisi ve VIP transfer çözümleri.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Yaktaş",
    url: "https://yaktasturizm.com",
    logo: "https://yaktasturizm.com/icon.svg",
    image: "https://yaktasturizm.com/icon.svg",
    email: "info@yaktasturizm.com",
    telephone: "+90 555 036 32 36",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Firüzköy Mah. Ali Gülmez Cad. No:94/A",
      addressLocality: "Avcılar",
      addressRegion: "İstanbul",
      addressCountry: "TR",
    },
    sameAs: ["https://www.instagram.com/yaktasturizm"],
  };

  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
