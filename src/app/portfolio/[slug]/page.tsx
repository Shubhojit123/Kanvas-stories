import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { EditorialPhotoGrid } from "@/components/portfolio/EditorialPhotoGrid";
import { weddings } from "@/data/weddings";

export function generateStaticParams() {
  return weddings.map((wedding) => ({
    slug: wedding.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const wedding = weddings.find((item) => item.slug === slug);

  if (!wedding) {
    return {
      title: "Wedding Portfolio | Kanvas Stories",
    };
  }

  return {
    title: `${wedding.coupleFull} | Wedding Portfolio`,
    description: wedding.description,
  };
}

export default async function WeddingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const wedding = weddings.find((item) => item.slug === slug);

  if (!wedding) {
    notFound();
  }

  return (
    <div className="relative min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <Navbar variant="light" />

      <main className="pt-[150px] sm:pt-[180px] lg:pt-[198px] pb-[90px] sm:pb-[110px] lg:pb-[120px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[6px]">
          {/* Couple Title & Narrative */}
          <header className="text-center">
            <h1 className="font-serif text-[28px] sm:text-[34px] font-normal leading-[1.3] lg:leading-[44.2px] tracking-[1.7px] uppercase text-black">
              {wedding.coupleFull}
            </h1>
            <p className="mt-6 max-w-[1096px] mx-auto font-baskervville text-[14px] leading-[21px] text-[#26211e]">
              {wedding.description}
            </p>
          </header>

          {/* 3-Column Editorial Photo Grid */}
          <EditorialPhotoGrid
            ariaLabel={`${wedding.coupleFull} Wedding Gallery`}
            className="mt-12 sm:mt-16 lg:mt-[84px]"
          />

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
