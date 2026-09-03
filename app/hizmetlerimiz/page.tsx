import type { Metadata } from "next";
import ServicesDetailPage from "../components/pages/services-detail-page";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description: "İstanbul'da güvenli personel taşımacılığı, öğrenci servisi ve konforlu VIP transfer hizmetleri.",
  alternates: { canonical: "/hizmetlerimiz" },
};

export default function HizmetlerimizPage() {
  return <ServicesDetailPage />;
}
