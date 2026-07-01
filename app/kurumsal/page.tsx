import type { Metadata } from "next";
import CorporateDetailPage from "../components/pages/corporate-detail-page";

export const metadata: Metadata = {
  title: "Kurumsal | Yaktaş",
  description: "Yaktaş'ın kurumsal yaklaşımı, misyonu, vizyonu ve hizmet standartları.",
};

export default function KurumsalPage() {
  return <CorporateDetailPage />;
}
