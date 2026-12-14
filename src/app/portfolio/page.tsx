import type { Metadata } from "next";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { CtaSection } from "@/components/home/CtaSection";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioShowcase } from "@/components/portfolio/PortfolioShowcase";
import { PortfolioTestimonials } from "@/components/portfolio/PortfolioTestimonials";

export const metadata: Metadata = {
  title: "Portfolio | Featured Destination Weddings",
  description:
    "Explore Kanvas Stories' curated wedding photography portfolio across Jodhpur, Kumbhalgarh, and luxury destination venues worldwide.",
};

export default function PortfolioPage() {
  return (
    <div className="relative min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <Navbar />
      <PortfolioHero />
      <PortfolioShowcase />
      <PortfolioTestimonials />
      <CtaSection bgClassName="bg-white" />
      <Footer />
    </div>
  );
}
