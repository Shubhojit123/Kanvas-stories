import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { EditorialPhotoGrid } from "@/components/portfolio/EditorialPhotoGrid";

export const metadata: Metadata = {
  title: "Gallery | Where Every Image Tells a Story",
  description:
    "Capturing Moments, Crafting Memories — explore the curated wedding photography gallery by Kanvas Stories.",
};

export default function GalleryPage() {
  return (
    <div className="relative min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <Navbar />

      {/* Hero Section (1920 x 600) */}
      <section className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] bg-[#26211e] overflow-hidden flex items-end justify-center">
        <img
          src="/assets/gallery-hero.webp"
          alt="Indian Hindu wedding couple hands during ceremony"
          data-scroll
          data-scroll-speed="-0.15"
          className="absolute inset-x-0 -top-[10%] w-full h-[120%] object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-black/45" aria-hidden="true" />

        <div
          data-scroll
          data-scroll-speed="0.05"
          className="relative z-10 w-full max-w-[1200px] mx-auto px-4 pb-8 sm:pb-10 lg:pb-[36px] text-center text-white"
        >
          <p className="font-serif text-[20px] sm:text-[28px] lg:text-[34px] font-normal leading-[1.3] lg:leading-[44.2px]">
            Capturing Moments, Crafting Memories
          </p>
          <h1 className="mt-1 sm:mt-2 font-serif text-[30px] sm:text-[44px] lg:text-[54px] font-normal leading-[1.1] lg:leading-[59.4px] tracking-[2.7px] uppercase">
            Where Every
            <br />
            Image Tells a Story
          </h1>
        </div>
      </section>

      {/* Main Gallery Grid */}
      <main className="pt-12 sm:pt-16 lg:pt-[96px] pb-[90px] sm:pb-[110px] lg:pb-[120px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[6px]">
          <EditorialPhotoGrid ariaLabel="Kanvas Stories Wedding Gallery" />

          {/* Back to Portfolio CTA */}
          <div className="mt-16 sm:mt-20 lg:mt-[120px] flex justify-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center w-[204px] h-[44px] border border-black text-black font-sans text-[12px] font-normal tracking-[2.4px] uppercase hover:bg-black hover:text-white transition-colors duration-300"
            >
              back to portfolio
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
