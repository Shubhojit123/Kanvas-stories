import Link from "next/link";
import { weddings, type WeddingPortfolioItem } from "@/data/weddings";

function WeddingCard({ wedding }: { wedding: WeddingPortfolioItem }) {
  return (
    <article data-scroll className="flex flex-col reveal-photo">
      {/* 4:5 Editorial Portrait Image */}
      <div className="block w-full aspect-[4/5] overflow-hidden bg-[#4f2a20] mb-8">
        <img
          src={wedding.coverImage}
          alt={`${wedding.coupleFull} - ${wedding.venue}`}
          className={`w-full h-full object-cover ${
            wedding.coverObjectPosition ?? "object-center"
          }`}
        />
      </div>

      {/* Couple Title */}
      <h2 className="font-serif text-[30px] sm:text-[34px] font-normal leading-[1.3] uppercase text-black">
        {wedding.coupleLine1}
        <br />
        {wedding.coupleLine2}
      </h2>

      {/* Akaroa Accent Divider */}
      <div className="w-full h-[1px] bg-[#dac6b0] my-5" />

      {/* Story Narrative */}
      <p className="font-baskervville text-[15px] leading-[21px] text-[#1d1d1b] mb-6">
        {wedding.description}
      </p>

      {/* Active View Wedding Button */}
      <div>
        <Link
          href={`/portfolio/${wedding.slug}`}
          className="inline-flex items-center justify-center w-[169px] h-[44px] border border-black text-black font-sans text-[13px] sm:text-[14px] font-normal tracking-[2.4px] uppercase hover:bg-black hover:text-white transition-colors duration-300"
        >
          view wedding
        </Link>
      </div>
    </article>
  );
}

export function PortfolioShowcase() {
  const [featured, navjeetPalak, arpitAyushi, himanshuVanshita, mitaliShashank] =
    weddings;

  return (
    <section className="relative w-full bg-white text-black">
      {/* Top Featured Couple Row (Prateek & Kritika) */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-0">
        <div className="flex flex-col-reverse lg:flex-row items-start">
          {/* Left Narrative Block */}
          <div
            data-scroll
            className="w-full lg:w-[600px] lg:pl-[160px] lg:pr-[40px] py-12 sm:py-16 lg:pt-[80px] lg:pb-[105px] reveal-fade"
          >
            <h2 className="font-serif text-[30px] sm:text-[34px] font-normal leading-[1.3] uppercase text-black">
              {featured.coupleLine1}
              <br />
              {featured.coupleLine2}
            </h2>

            <div className="w-full max-w-[440px] h-[1px] bg-[#dac6b0] my-5" />

            <p className="font-baskervville text-[15px] leading-[21px] text-[#1d1d1b] max-w-[440px] mb-7">
              {featured.description}
            </p>

            <div>
              <Link
                href={`/portfolio/${featured.slug}`}
                className="inline-flex items-center justify-center w-[169px] h-[44px] border border-black text-black font-sans text-[13px] sm:text-[14px] font-normal tracking-[2.4px] uppercase hover:bg-black hover:text-white transition-colors duration-300"
              >
                view wedding
              </Link>
            </div>
          </div>

          {/* Right Overlapping Portrait Image (overlaps Hero by 191px on desktop) */}
          <div
            data-scroll
            data-scroll-speed="0.08"
            className="w-full max-w-[420px] mx-auto lg:mx-0 lg:w-[400px] lg:ml-[40px] mt-10 lg:-mt-[191px] relative z-20 pb-4 lg:pb-12"
          >
            <div className="block w-full aspect-[4/5] lg:aspect-[400/609] overflow-hidden bg-[#4f2a20] shadow-xl">
              <img
                src={featured.coverImage}
                alt={`${featured.coupleFull} - ${featured.venue}`}
                className={`w-full h-full object-cover ${
                  featured.coverObjectPosition ?? "object-top"
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Pearl Bush Horizontal Divider */}
      <div className="w-full h-[1px] bg-[#ebe3d6]" />

      {/* Staggered 2-Column Editorial Grid */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-0 relative">
        {/* Vertical Center Line (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#ebe3d6] -translate-x-1/2"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Column */}
          <div className="lg:pl-[160px] lg:pr-[40px] pt-14 lg:pt-[78px] pb-12 lg:pb-28 space-y-16 lg:space-y-[110px]">
            <WeddingCard wedding={navjeetPalak} />
            <WeddingCard wedding={himanshuVanshita} />
          </div>

          {/* Right Column */}
          <div
            data-scroll
            data-scroll-speed="0.05"
            className="lg:pl-[40px] lg:pr-[160px] pt-4 lg:pt-[76px] pb-16 lg:pb-28 flex flex-col"
          >
            {/* Editorial Italic Quote */}
            <blockquote className="mb-14 lg:mb-[150px] lg:pl-[3px]">
              <p className="font-baskervville italic text-[22px] sm:text-[27px] leading-[32.4px] text-[#26211e]">
                If the images from your wedding day make you smile, laugh or cry,
                we have done our job well.
              </p>
            </blockquote>

            <div className="space-y-16 lg:space-y-[110px]">
              <WeddingCard wedding={arpitAyushi} />
              <WeddingCard wedding={mitaliShashank} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
