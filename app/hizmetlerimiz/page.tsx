import type { Metadata } from "next";
import ServicesDetailPage from "../components/pages/services-detail-page";

export const metadata: Metadata = {
  title: "Hizmetlerimiz | Yaktaş",
  description: "Personel, öğrenci ve VIP transfer hizmetlerimiz.",
};

export default function HizmetlerimizPage() {
  return <ServicesDetailPage />;
}
