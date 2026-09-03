import type { Metadata } from "next";
import FleetDetailPage from "../components/pages/fleet-detail-page";

export const metadata: Metadata = {
  title: "Araç Filosu",
  description: "Yaktaş'ın modern, bakımlı ve farklı ihtiyaçlara uygun araç filosu.",
  alternates: { canonical: "/arac-filosu" },
};

export default function AracFilosuPage() {
  return <FleetDetailPage />;
}
