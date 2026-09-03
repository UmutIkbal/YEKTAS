import type { Metadata } from "next";
import CorporateDetailPage from "../components/pages/corporate-detail-page";

export const metadata: Metadata = {
  title: "Kurumsal",
  description: "Yaktaş'ın kurumsal yaklaşımı, misyonu, vizyonu ve hizmet standartları.",
  alternates: { canonical: "/kurumsal" },
};

export default function KurumsalPage() {
  return <CorporateDetailPage />;
}
