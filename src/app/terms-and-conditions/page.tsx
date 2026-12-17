import type { Metadata } from "next";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | Kanvas Stories",
  description:
    "Booking, payment, cancellation, raw data delivery, copyright, photo selection, album delivery, and video editing terms for Kanvas Stories.",
};

interface TermsSubgroup {
  subtitle?: string;
  items: string[];
}

interface TermsSection {
  number: string;
  title: string;
  groups: TermsSubgroup[];
}

const termsSections: TermsSection[] = [
  {
    number: "1.",
    title: "Booking and Payment",
    groups: [
      {
        subtitle: "For weddings",
        items: [
          "30% as a token amount at the time of booking",
          "60% 1 month before the event date",
          "10% at the time of delivery of album and videos",
        ],
      },
      {
        subtitle: "For Pre weddings",
        items: [
          "50% as a token amount at the time of booking",
          "40% 1 month before shoot date",
          "10% at the end of pre wedding shoot",
        ],
      },
      {
        subtitle: "For all other events",
        items: [
          "50% as a token amount at the time of booking",
          "50% 1 month before the event date (may change depend upon time between booking date & event date)",
        ],
      },
    ],
  },
  {
    number: "2.",
    title: "Cancellation and Rescheduling",
    groups: [
      {
        items: [
          "If the client cancels the booking within 15 days of booking (may change depending upon the time between booking date & event date), payments excluding any advance done by the photographer to any vendor for the event will be refunded.",
          "Rescheduling is subject to availability and may incur additional fees.",
        ],
      },
    ],
  },
  {
    number: "3.",
    title: "Photographer/Studio Responsibilities",
    groups: [
      {
        items: [
          "The Photographer will provide professional photography services as outlined in the agreed package.",
          "The Photographer will strive to capture all key moments but cannot guarantee specific shots due to varying conditions or Client cooperation.",
          "The Photographer is not liable for delays or interference caused by the venue, guests, or external factors.",
        ],
      },
    ],
  },
  {
    number: "4.",
    title: "Client Responsibilities",
    groups: [
      {
        items: [
          "The Client must provide a schedule of events and discuss specific shot requirements before the event day.",
          "The Client is responsible for securing any necessary permissions or permits for photography at the venue(s).",
          "A designated point of contact should be provided to assist the Photographer during the event.",
        ],
      },
    ],
  },
  {
    number: "5.",
    title: "Raw Data Delivery & Storage",
    groups: [
      {
        items: [
          "Images & videos will be provided in high-resolution digital format.",
          "Clients are requested to provide an External storage to the team before the event or within a week after the event.",
          "Client’s photo & video data will be stored for a period of 1 month from the date of delivery. After this period, the Photographer reserves the right to delete or archive the images unless the Client has requested extended storage in writing.",
          "Clients are advised to back up, and securely store their delivered images to prevent loss.",
          "While every effort is made to safeguard images, the Photographer cannot guarantee against data loss caused by events beyond their control (e.g., hardware failure, natural disasters).",
        ],
      },
    ],
  },
  {
    number: "6.",
    title: "Copyright",
    groups: [
      {
        items: [
          "The Party agree that the Photographer will maintain the copyright for all the photographs taken by him.",
          "The Photographer here by grants the Client the permission to make copies of the images for friends and family.",
          "The Photographer may use the images for portfolio, marketing, and promotional purposes unless the Client requests not to use it.",
        ],
      },
    ],
  },
  {
    number: "7.",
    title: "Photo Selection",
    groups: [
      {
        items: [
          "Timely Selection: The Client must finalize their selection of photographs as soon as they receive the images",
          "Delay: If the Client fails to provide their selection within the specified time frame as discussed at time of booking (typically 6-8 months form the event date), there will be increase in the total package cost by 1% to 5% depend upon increase in costing of print agencies.",
        ],
      },
    ],
  },
  {
    number: "8.",
    title: "Photo Editing",
    groups: [
      {
        subtitle: "Video Editing Timeline",
        items: [
          "The Photographer will edit photos in their professional style, as discussed during the booking process or shown in the portfolio.",
          "The editing process includes basic adjustments such as colour correction, exposure, cropping, and minor retouching.",
        ],
      },
      {
        subtitle: "Advanced Editing",
        items: [
          "Requests for advanced edits, such as background removal, extensive retouching, or object removal, may incur additional fees.",
          "The cost for advanced edits will be communicated to the Client before proceeding.",
        ],
      },
      {
        subtitle: "Revisions",
        items: [
          "The Client is entitled to 2 rounds of design revisions at no additional cost.",
          "Additional revisions beyond the included rounds may incur an extra fee.",
        ],
      },
    ],
  },
  {
    number: "9.",
    title: "Album Delivery",
    groups: [
      {
        subtitle: "Album Designing",
        items: [
          "The Photographer will provide an initial album design within 20 days (may change depending upon the schedule) based on the Client's chosen photos and preferences.",
          "The Client must provide feedback on the design within 7 days of receiving it.",
        ],
      },
      {
        subtitle: "Number of Sheets and Additional Costs",
        items: [
          "If the Client requests additional sheets, each additional sheet will cost depend upon the sheet selection at the time of booking.",
          "The Photographer will inform the Client of any additional costs before proceeding with extra sheets.",
        ],
      },
      {
        subtitle: "Revisions",
        items: [
          "The Client is entitled to 2 rounds of design revisions at no additional cost.",
          "Additional revisions beyond the included rounds may incur an extra fee.",
        ],
      },
      {
        subtitle: "Approval and Printing",
        items: [
          "Once the Client approves the final design, the album will be sent for printing 3 business days of approval.",
        ],
      },
      {
        subtitle: "Printing and Delivery",
        items: [
          "Printing and binding of the album will take approximately 2-3 weeks, depending on the production schedule.",
          "The Photographer will notify the Client when the album is ready for delivery or collection.",
        ],
      },
      {
        subtitle: "Delays",
        items: [
          "The Photographer is not responsible for delays caused by the Client’s late approval, unforeseen printing issues, or shipping delays beyond their control.",
        ],
      },
    ],
  },
  {
    number: "10.",
    title: "Video Editing",
    groups: [
      {
        subtitle: "Editing Style",
        items: [
          "The Photographer/Videographer will edit videos in their professional style, as demonstrated in their portfolio or as discussed during the booking process.",
          "Video editing includes basic adjustments such as colour grading, trimming, transitions, and adding background music.",
        ],
      },
      {
        subtitle: "Advanced Editing",
        items: [
          "Requests for advanced edits, such as adding special effects, subtitles, or complex animations, may incur additional charges.",
          "The cost of advanced edits will be communicated to the Client for approval before proceeding.",
        ],
      },
      {
        subtitle: "Music and Audio",
        items: [
          "If the Client requests specific music, they must be communicated before the editing process begins.",
        ],
      },
      {
        subtitle: "Video Editing Timeline",
        items: [
          "The initial edited video will be delivered within 10-12 weeks after the event date may change depending upon the type of event).",
          "In case of pre wedding video will be delivered within 2-4 weeks after shoot date.",
          "Any delays caused by unforeseen circumstances will be communicated to the Client promptly.",
        ],
      },
      {
        subtitle: "Revisions",
        items: [
          "The Client is entitled to 2 rounds of design revisions at no additional cost.",
          "Additional revisions beyond the included rounds may incur an extra fee.",
        ],
      },
      {
        subtitle: "Delivery Format",
        items: [
          "The final video will be delivered in high-definition digital format.",
        ],
      },
    ],
  },
  {
    number: "11.",
    title: "Other",
    groups: [
      {
        items: [
          "The Party agree that the Photographers will be provided with Room Accommodation by the Client.",
          "The Photographer will not be held liable for the poor quality of photographs in case of the guest’s interference with the photographer’s work.",
          "Our team is not shooting any kind of food photos (Breakfast, Lunch & Dinner or guest) with food who taking their meal.",
        ],
      },
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="relative min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <Navbar />

      {/* Dark Lineart Banner Header (402px on desktop) */}
      <section className="relative w-full h-[320px] sm:h-[360px] lg:h-[402px] bg-[#2d2d2d] overflow-hidden flex items-end justify-center">
        <img
          src="/assets/featured-lineart.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50 rotate-180 -scale-y-100 pointer-events-none select-none"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 pb-12 sm:pb-16 lg:pb-[70px] text-center">
          <h1 className="font-serif text-[32px] sm:text-[42px] lg:text-[50px] font-normal leading-[1.2] lg:leading-[59.4px] tracking-[2.7px] uppercase text-white">
            Terms &amp; Conditions
          </h1>
        </div>
      </section>

      {/* Terms Content */}
      <main className="py-10 sm:py-12 lg:pt-[46px] lg:pb-[96px]">
        <div className="w-full max-w-[1280px] lg:w-[66.67%] mx-auto px-6 sm:px-10 lg:px-0 font-baskervville text-[14px] leading-[22px] text-black text-justify">
          {termsSections.map((section) => (
            <section key={section.number} className="mb-1">
              <h2 className="font-normal">
                <span className="inline-block w-8">{section.number}</span>
                {section.title}
              </h2>

              {section.groups.map((group, groupIndex) => (
                <div key={groupIndex}>
                  {group.subtitle && (
                    <p>
                      <span className="inline-block w-8">-</span>
                      {group.subtitle}
                    </p>
                  )}
                  {group.items.map((item, itemIndex) => (
                    <p
                      key={itemIndex}
                      className={
                        group.subtitle ? "pl-0" : "flex items-start"
                      }
                    >
                      {group.subtitle ? (
                        `- ${item}`
                      ) : (
                        <>
                          <span className="inline-block w-8 shrink-0">-</span>
                          <span>{item}</span>
                        </>
                      )}
                    </p>
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
