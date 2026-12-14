import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";

export default function NotFound() {
  return (
    <div
      id="hero"
      className="relative min-h-screen flex flex-col bg-white text-black selection:bg-black selection:text-white"
    >
      <Navbar variant="light" />

      <main className="flex-1 flex items-center justify-center px-6 pt-36 pb-24 sm:pt-44 sm:pb-32">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-sans text-[12px] sm:text-[13px] font-medium tracking-[2.4px] uppercase text-[#26211e]/70 mb-4">
            404 — Page Not Found
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[48px] font-normal leading-[1.18] tracking-[2px] uppercase text-black">
            This Frame Has Not
            <br />
            Been Captured Yet
          </h1>

          <div className="w-24 h-[1px] bg-[#dac6b0] mx-auto my-7" />

          <p className="font-baskervville text-[15px] leading-[24px] text-[#26211e] max-w-lg mx-auto mb-10">
            The page or wedding story you are looking for may have moved or no
            longer exists. Explore our featured portfolio or return home to
            continue your journey.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-black border border-black text-white font-sans text-[12px] sm:text-[13px] font-normal tracking-[2.4px] uppercase hover:bg-white hover:text-black transition-colors duration-300"
            >
              Back to Home
            </Link>
            <Link
              href="/portfolio"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-white border border-[#dac6b0] text-black font-sans text-[12px] sm:text-[13px] font-normal tracking-[2.4px] uppercase hover:bg-black hover:text-white hover:border-black transition-colors duration-300"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
