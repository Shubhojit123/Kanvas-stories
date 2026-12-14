import type { Metadata } from "next";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { InquireHero } from "@/components/inquire/InquireHero";
import { InquireForm } from "@/components/inquire/InquireForm";
import { InquireCollage } from "@/components/inquire/InquireCollage";
import { InquireInstagram } from "@/components/inquire/InquireInstagram";

export const metadata: Metadata = {
  title: "Inquire | Kanvas Stories - Destination Wedding Photography",
  description:
    "Inquire with Kanvas Stories for North Indian, Fusion & Destination Wedding Photography in Jodhpur and worldwide.",
};

export default function InquirePage() {
  return (
    <div className="relative min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <Navbar />
      <InquireHero />
      <InquireForm />
      <InquireCollage />
      <InquireInstagram />
      <Footer />
    </div>
  );
}
