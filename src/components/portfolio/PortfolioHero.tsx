export function PortfolioHero() {
  return (
    <section
      id="hero"
      className="relative w-full h-[520px] sm:h-[580px] lg:h-[600px] bg-[#26211e] flex items-end lg:items-center overflow-hidden"
    >
      {/* Background Image with Cocoa Tint & 40% Image Opacity matching Figma */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/portfolio/portfolio-hero.jpg"
          alt="Featured Weddings - Kanvas Stories Jodhpur"
          className="w-full h-full object-cover object-[center_60%] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#26211e]/70 via-transparent to-black/35" />
      </div>

      {/* Hero Headline Container */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 lg:px-0 pb-14 sm:pb-16 lg:pb-0 lg:pt-16">
        <div className="lg:pl-[20px] max-w-[520px]">
          <p className="font-sans text-[13px] sm:text-[14px] font-semibold tracking-[2.4px] uppercase text-white mb-2">
            FEATURED WEDDINGS
          </p>
          <h1 className="font-serif text-[38px] sm:text-[52px] lg:text-[64px] font-normal leading-[1.09] tracking-[3px] sm:tracking-[5px] text-white capitalize">
            Transforming
            <br />
            Memories Into
            <br />
            Masterpieces
          </h1>
        </div>
      </div>
    </section>
  );
}
