import type { Metadata } from "next";
import FleetDetailPage from "../components/pages/fleet-detail-page";

export const metadata: Metadata = {
  title: "Araç Filosu | Yaktaş",
  description: "Yaktaş'ın modern, bakımlı ve farklı ihtiyaçlara uygun araç filosu.",
};

export default function AracFilosuPage() {
  return <FleetDetailPage />;
}
