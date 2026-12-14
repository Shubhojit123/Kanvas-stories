export function InquireCollage() {
  return (
    <section className="w-full bg-white py-12 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        {/* Desktop Staggered 5-Photo Collage (matching Figma coordinates) */}
        <div className="hidden lg:block relative h-[700px] w-full max-w-[1200px] mx-auto">
          {/* Image 1: RAM_2208 (Left Upper) */}
          <div className="absolute left-0 top-[140px] w-[298px] h-[198px] overflow-hidden shadow-lg z-10">
            <img
              src="/assets/inquire/collage-1.jpg"
              alt="Bridal portrait detail - Kanvas Stories"
              className="w-full h-full object-cover object-right hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Image 2: RAM_5435 (Left Lower) */}
          <div className="absolute left-[150px] top-[391px] w-[446px] h-[297px] overflow-hidden shadow-xl z-20">
            <img
              src="/assets/inquire/collage-2.jpg"
              alt="Mehndi celebration - Kanvas Stories"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Image 3: 0N2A4871 (Center Hero Portrait) */}
          <div className="absolute left-[427px] top-[95px] w-[330px] h-[420px] overflow-hidden shadow-2xl z-30">
            <img
              src="/assets/inquire/collage-3.jpg"
              alt="Intimate monochrome couple portrait - Kanvas Stories"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Image 4: RAM_4561 (Right Upper) */}
          <div className="absolute left-[679px] top-0 w-[420px] h-[280px] overflow-hidden shadow-xl z-10">
            <img
              src="/assets/inquire/collage-4.jpg"
              alt="Royal varmala ceremony - Kanvas Stories"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Image 5: IMG_9600 (Right Lower) */}
          <div className="absolute right-[-40px] xl:right-[-84px] top-[338px] w-[371px] h-[248px] overflow-hidden shadow-xl z-20">
            <img
              src="/assets/inquire/collage-5.jpg"
              alt="Destination wedding couple walk - Kanvas Stories"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Mobile / Tablet Responsive Grid */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          <div className="sm:col-span-2 aspect-[330/420] max-w-sm mx-auto w-full overflow-hidden shadow-xl">
            <img
              src="/assets/inquire/collage-3.jpg"
              alt="Intimate monochrome couple portrait - Kanvas Stories"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="aspect-[3/2] overflow-hidden shadow-md">
            <img
              src="/assets/inquire/collage-1.jpg"
              alt="Bridal portrait detail"
              className="w-full h-full object-cover object-right"
            />
          </div>
          <div className="aspect-[3/2] overflow-hidden shadow-md">
            <img
              src="/assets/inquire/collage-4.jpg"
              alt="Royal varmala ceremony"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="aspect-[3/2] overflow-hidden shadow-md">
            <img
              src="/assets/inquire/collage-2.jpg"
              alt="Mehndi celebration"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="aspect-[3/2] overflow-hidden shadow-md">
            <img
              src="/assets/inquire/collage-5.jpg"
              alt="Destination wedding couple walk"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
