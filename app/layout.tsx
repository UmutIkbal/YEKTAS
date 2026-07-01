import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yaktaş | Güvenli ve Konforlu Taşımacılık",
  description: "Yaktaş resmi web sitesi. Personel, öğrenci, VIP transfer ve araç kiralama hizmetleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
