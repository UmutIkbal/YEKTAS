import type { Metadata } from "next";
import ContactSection from "./components/sections/contact-section";
import CorporateSection from "./components/sections/corporate-section";
import FleetSection from "./components/sections/fleet-section";
import HeroSection from "./components/sections/hero-section";
import ServicesSection from "./components/sections/services-section";
import SiteFooter from "./components/sections/site-footer";
import SiteHeader from "./components/sections/site-header";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="overflow-x-clip bg-slate-50 text-slate-900">
      <SiteHeader />
      <HeroSection />
      <CorporateSection />
      <ServicesSection />
      <FleetSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
