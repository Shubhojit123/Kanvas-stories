import { siteConfig } from "@/config/site";

const instagramTiles = [
  {
    src: "/assets/inquire/insta-1.jpg",
    alt: "Kanvas Stories wedding photography highlight 1",
    position: "object-center",
  },
  {
    src: "/assets/inquire/insta-2.jpg",
    alt: "Kanvas Stories wedding photography highlight 2",
    position: "object-center",
  },
  {
    src: "/assets/inquire/insta-3.jpg",
    alt: "Kanvas Stories wedding photography highlight 3",
    position: "object-[center_20%]",
  },
  {
    src: "/assets/inquire/insta-4.jpg",
    alt: "Kanvas Stories wedding photography highlight 4",
    position: "object-center",
  },
  {
    src: "/assets/inquire/insta-5.jpg",
    alt: "Kanvas Stories wedding photography highlight 5",
    position: "object-[center_20%]",
  },
];

export function InquireInstagram() {
  return (
    <section className="w-full bg-[#e4e4e4] py-24 sm:py-32 text-center">
      <div className="max-w-[932px] mx-auto px-6 lg:px-0">
        <p className="font-sans text-[12px] font-normal tracking-[2.4px] uppercase text-[#26211e] mb-10 sm:mb-12">
          follow our journey
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-[18px]">
          {instagramTiles.map((tile, idx) => (
            <a
              key={idx}
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group block aspect-square overflow-hidden bg-black/10"
            >
              <img
                src={tile.src}
                alt={tile.alt}
                className={`w-full h-full object-cover ${tile.position} group-hover:scale-105 transition-transform duration-500`}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
