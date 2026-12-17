export interface GalleryPhoto {
  src: string;
  alt: string;
  variant: "tall" | "short";
}

const column1Photos: GalleryPhoto[] = [
  {
    src: "/assets/portfolio/prateek-kritika/01.webp",
    alt: "Kritika bridal portrait in pink lehenga at Madhuram Royle, Jodhpur",
    variant: "tall",
  },
  {
    src: "/assets/portfolio/prateek-kritika/02.webp",
    alt: "Prateek and Kritika wedding ceremony portrait",
    variant: "tall",
  },
  {
    src: "/assets/portfolio/prateek-kritika/03.webp",
    alt: "Prateek and Kritika reception evening portrait",
    variant: "tall",
  },
  {
    src: "/assets/portfolio/prateek-kritika/04.webp",
    alt: "Prateek and Kritika wedding celebration moment",
    variant: "short",
  },
  {
    src: "/assets/portfolio/prateek-kritika/05.webp",
    alt: "Prateek and Kritika traditional ceremony",
    variant: "short",
  },
  {
    src: "/assets/portfolio/prateek-kritika/06.webp",
    alt: "Kritika bridal close-up portrait",
    variant: "short",
  },
];

const column2Photos: GalleryPhoto[] = [
  {
    src: "/assets/portfolio/prateek-kritika/07.webp",
    alt: "Prateek and Kritika couple portrait in wedding attire",
    variant: "tall",
  },
  {
    src: "/assets/portfolio/prateek-kritika/08.webp",
    alt: "Kritika joyful haldi ceremony with flower petals",
    variant: "tall",
  },
  {
    src: "/assets/portfolio/prateek-kritika/09.webp",
    alt: "Prateek and Kritika editorial pre-wedding veil shot",
    variant: "tall",
  },
  {
    src: "/assets/portfolio/prateek-kritika/10.webp",
    alt: "Kritika close-up portrait with red backdrop",
    variant: "short",
  },
  {
    src: "/assets/portfolio/prateek-kritika/11.webp",
    alt: "Prateek and Kritika mandap floral stage",
    variant: "short",
  },
  {
    src: "/assets/portfolio/prateek-kritika/12.webp",
    alt: "Prateek and Kritika standing beneath heritage sandstone arches",
    variant: "short",
  },
];

const column3Photos: GalleryPhoto[] = [
  {
    src: "/assets/portfolio/prateek-kritika/13.webp",
    alt: "Kritika portrait against Jodhpur sandstone architecture",
    variant: "short",
  },
  {
    src: "/assets/portfolio/prateek-kritika/14.webp",
    alt: "Prateek and Kritika candid haldi smile",
    variant: "tall",
  },
  {
    src: "/assets/portfolio/prateek-kritika/15.webp",
    alt: "Kritika seated bridal portrait in magenta lehenga",
    variant: "tall",
  },
  {
    src: "/assets/portfolio/prateek-kritika/16.webp",
    alt: "Bridal kundan necklace jewelry detail",
    variant: "short",
  },
  {
    src: "/assets/portfolio/prateek-kritika/17.webp",
    alt: "Prateek and Kritika intimate wedding moment",
    variant: "short",
  },
  {
    src: "/assets/portfolio/prateek-kritika/18.webp",
    alt: "Prateek and Kritika varmala celebration under floral arch",
    variant: "short",
  },
  {
    src: "/assets/portfolio/prateek-kritika/19.webp",
    alt: "Prateek and Kritika framed by carved jali archway",
    variant: "short",
  },
];

function GalleryColumn({
  photos,
  speed,
}: {
  photos: GalleryPhoto[];
  speed?: string;
}) {
  return (
    <div
      data-scroll={speed ? true : undefined}
      data-scroll-speed={speed}
      className="flex flex-col gap-[12px]"
    >
      {photos.map((photo) => (
        <div
          key={photo.src}
          data-scroll
          className={`w-full overflow-hidden bg-[#432604] reveal-photo ${
            photo.variant === "tall"
              ? "aspect-[388/480]"
              : "aspect-[388/256]"
          }`}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      ))}
    </div>
  );
}

export function EditorialPhotoGrid({
  ariaLabel = "Wedding Photography Gallery",
  className = "",
}: {
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <section
      aria-label={ariaLabel}
      className={`grid grid-cols-1 md:grid-cols-3 gap-[12px] items-start ${className}`}
    >
      <GalleryColumn photos={column1Photos} />
      <GalleryColumn photos={column2Photos} speed="0.04" />
      <GalleryColumn photos={column3Photos} speed="0.08" />
    </section>
  );
}
