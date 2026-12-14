export interface WeddingPortfolioItem {
  slug: string;
  coupleLine1: string;
  coupleLine2: string;
  coupleFull: string;
  venue: string;
  description: string;
  coverImage: string;
  coverObjectPosition?: string;
}

export const weddings: WeddingPortfolioItem[] = [
  {
    slug: "prateek-and-kritika",
    coupleLine1: "Prateek &",
    coupleLine2: "Kritika",
    coupleFull: "Prateek & Kritika",
    venue: "Madhuram Royle, Jodhpur",
    description:
      "Madhuram Royle in Jodhpur was the perfect setting for Prateek & Kritika’s elegant Indian Hindu wedding. Set against the regal charm of Rajasthan, the venue’s grand architecture and serene surroundings created a dreamy backdrop for their vows. Every corner was filled with rich cultural details, vibrant colors, and timeless décor — all thoughtfully chosen by the bride to reflect their vision. The result was a celebration as breathtaking as their love story.",
    coverImage: "/assets/portfolio/prateek-kritika.jpg",
    coverObjectPosition: "object-top",
  },
  {
    slug: "navjeet-and-palak",
    coupleLine1: "Navjeet &",
    coupleLine2: "Palak",
    coupleFull: "Navjeet & Palak",
    venue: "Madhuram Royle, Jodhpur",
    description:
      "Under the golden skies of Jodhpur, Madhuram Royle came alive with the colors, music, and magic of Navjeet & Palak’s wedding. Royal arches framed their vows, while the melodies of dhol and laughter filled the air. Palak’s graceful elegance met Navjeet’s spirited Singh energy, weaving a celebration that was as grand as the palace walls and as heartfelt as their first look. Every frame, every glance, every beat — a timeless story unfolding in the heart of Rajasthan.",
    coverImage: "/assets/portfolio/navjeet-palak.jpg",
    coverObjectPosition: "object-[70%_35%]",
  },
  {
    slug: "arpit-and-ayushi",
    coupleLine1: "Arpit &",
    coupleLine2: "Ayushi",
    coupleFull: "Arpit & Ayushi",
    venue: "Marugarh Resort, Jodhpur",
    description:
      "The wedding celebration of Arpit & Ayushi was nothing short of a royal affair that left guests spellbound. This grand event was among the most spectacular weddings ever hosted at the Marugarh Resort, Jodhpur. The expansive venue was transformed into a wedding wonderland, with each area uniquely styled for the Ring Ceremony, Sangeet, Wedding Ceremony, and Reception. From opulent décor to seamless cultural blends, every moment radiated elegance, joy, and unforgettable charm.",
    coverImage: "/assets/portfolio/arpit-ayushi.jpg",
    coverObjectPosition: "object-center",
  },
  {
    slug: "himanshu-and-vanshita",
    coupleLine1: "Himanshu &",
    coupleLine2: "Vanshita",
    coupleFull: "Himanshu & Vanshita",
    venue: "Devi Palace Resort, Kumbhalgarh",
    description:
      "The wedding celebration of Himanshu & Vanshita was nothing short of a regal spectacle that left everyone mesmerized. Hosted at the magnificent Devi Palace Resort in Kumbhalgarh, the event was a perfect blend of royal grandeur and heartfelt traditions. The sprawling venue was transformed into a dreamlike setting, with dedicated spaces for the vibrant Haldi, Sangeet, the sacred Wedding Ceremony, and the elegant Reception. From the breathtaking backdrop of Kumbhalgarh’s hills to the intricate décor details, every moment was a masterpiece in celebration.",
    coverImage: "/assets/portfolio/himanshu-vanshita.jpg",
    coverObjectPosition: "object-[center_25%]",
  },
  {
    slug: "mitali-and-shashank",
    coupleLine1: "Mitali &",
    coupleLine2: "Shashank",
    coupleFull: "Mitali & Shashank",
    venue: "Treehouse Rajbagh, Jodhpur",
    description:
      "The wedding celebration of Mitali & Shashank was nothing short of magical, leaving every guest in awe. Hosted at the serene and elegant Treehouse Rajbagh in Jodhpur, the event blended natural beauty with timeless traditions. The venue was transformed into a vibrant wedding paradise, with unique settings for the lively Mayra,  Haldi, Sangeet, the soulful Wedding Ceremony, and the glamorous Reception. From lush green lawns framed by royal architecture to décor that told their love story, every moment radiated joy, elegance, and unforgettable charm.",
    coverImage: "/assets/portfolio/mitali-shashank.jpg",
    coverObjectPosition: "object-center",
  },
];
