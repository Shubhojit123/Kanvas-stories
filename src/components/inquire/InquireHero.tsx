import { siteConfig } from "@/config/site";

export function InquireHero() {
  return (
    <section id="hero" className="w-full bg-white p-3 sm:p-5 lg:p-[30px]">
      <div className="relative w-full min-h-[640px] sm:min-h-[820px] lg:h-[1080px] xl:h-[1143px] bg-[#26211e] flex flex-col justify-end overflow-hidden">
        {/* Background Hero Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/inquire/inquire-hero.jpg"
            alt="Make your day memorable - Kanvas Stories Jodhpur"
            className="w-full h-full object-cover object-[center_65%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35" />
        </div>

        {/* Bottom-Left Editorial Copy matching Figma coordinates */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-[38px] pb-10 sm:pb-14 lg:pb-[65px] max-w-[560px] text-white">
          <p className="font-sans text-[13px] sm:text-[14px] font-normal tracking-[2.4px] uppercase text-white mb-4">
            LET’S DISCUSS HOW WE CAN
          </p>

          <h1 className="font-serif text-[34px] sm:text-[44px] lg:text-[50px] font-normal leading-[1.18] tracking-[2.7px] uppercase text-white mb-4">
            Make your day
            <br />
            memorable
          </h1>

          <p className="font-baskervville text-[14px] leading-[21px] text-white/95">
            For wedding &amp; events, please fill the contact form below.
            <br />
            For all other inquiries, please email us directly at{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="underline underline-offset-4 hover:text-white/80 transition-colors"
            >
              {siteConfig.contact.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
