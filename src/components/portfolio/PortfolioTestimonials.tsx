"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface PortfolioTestimonial {
  id: number;
  number: string;
  couple: string;
  venue: string;
  quote: string;
  image: string;
  imagePosition: string;
}

const testimonials: PortfolioTestimonial[] = [
  {
    id: 1,
    number: "01",
    couple: "raj s.",
    venue: "Destination Wedding, Jodhpur",
    quote:
      "Service was wonderful. Make sure you share all your customs and traditions beforehand and which candid moments matter most to your family — Kanvas Stories captured every single emotion and ritual with warmth and precision.",
    image: "/assets/portfolio/testimonial-couple.jpg",
    imagePosition: "object-[78%_center]",
  },
  {
    id: 2,
    number: "02",
    couple: "kelly + nirav",
    venue: "Weekend Indian Fusion Wedding",
    quote:
      "Thank you so much for capturing our entire weekend Indian fusion wedding in Napa and letting us feel like we’re there again with your images! This was definitely a weekend we will never forget and you and team made it certain that we will never forget it. The three of you captured every aspect of the weekend and we are so grateful for that. Thank you thank you thank you!",
    image: "/assets/portfolio/testimonial-couple.jpg",
    imagePosition: "object-[78%_center]",
  },
  {
    id: 3,
    number: "03",
    couple: "prateek + kritika",
    venue: "Madhuram Royle, Jodhpur",
    quote:
      "Every time we scroll through our wedding gallery, we relive the laughter, the music, and the quiet emotional glances we didn't even notice in the moment. Kanvas Stories turned our celebration into timeless art.",
    image: "/assets/portfolio/testimonial-couple.jpg",
    imagePosition: "object-[78%_center]",
  },
];

export function PortfolioTestimonials() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  const current = testimonials[activeIndex];
  const totalCount = String(testimonials.length).padStart(2, "0");
  const progressPercent = ((activeIndex + 1) / testimonials.length) * 100;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      className="w-full bg-[#e4e4e4] py-20 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Main Horizontal Editorial Layout */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-10 lg:gap-14">
          {/* Left: Vertical "LOVE WE GET" + Portrait Image */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <div className="hidden sm:flex items-center justify-center w-[58px] h-[397px]">
              <h2 className="font-serif text-[46px] lg:text-[54px] font-normal leading-[59.4px] tracking-[2.7px] uppercase text-black whitespace-nowrap -rotate-90">
                LOVE WE GET
              </h2>
            </div>

            <div className="sm:hidden text-center w-full mb-2">
              <h2 className="font-serif text-[32px] font-normal tracking-[2.4px] uppercase text-black">
                LOVE WE GET
              </h2>
            </div>

            <div className="w-[240px] sm:w-[276px] aspect-[276/397] overflow-hidden bg-[#432604] shadow-lg shrink-0">
              <img
                src={current.image}
                alt={current.couple}
                className={`w-full h-full object-cover ${current.imagePosition}`}
              />
            </div>
          </div>

          {/* Right: Quote Icon, Narrative, Counter & Slider Controls */}
          <div className="flex-1 max-w-[475px] w-full flex flex-col justify-between pt-1">
            {/* Quote Outline Mark */}
            <div className="mb-6">
              <img
                src="/assets/portfolio/quote-outline.svg"
                alt=""
                width={76}
                height={58}
                className="opacity-90"
              />
            </div>

            {/* Quote Copy */}
            <p className="font-baskervville text-[14px] sm:text-[15px] leading-[22px] text-[#26211e] mb-5 min-h-[120px]">
              {current.quote}
            </p>

            {/* Couple Name */}
            <p className="font-sans text-[12px] font-normal tracking-[2.4px] uppercase text-[#26211e] mb-12">
              {current.couple}
            </p>

            {/* Counter + Progress Line + Arrows */}
            <div className="space-y-3">
              <div className="flex items-end justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-[34px] leading-none text-[#26211e]">
                    {current.number} /
                  </span>
                  <span className="font-sans text-[12px] tracking-[2.4px] uppercase text-[#26211e]">
                    {totalCount}
                  </span>
                </div>

                {/* Prev / Next Arrow Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="p-1 hover:opacity-65 transition-opacity focus:outline-none"
                  >
                    <img
                      src="/assets/portfolio/testimonial-arrow.svg"
                      alt="Previous"
                      width={34}
                      height={36}
                      className="rotate-180"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="p-1 hover:opacity-65 transition-opacity focus:outline-none"
                  >
                    <img
                      src="/assets/portfolio/testimonial-arrow.svg"
                      alt="Next"
                      width={34}
                      height={36}
                    />
                  </button>
                </div>
              </div>

              {/* Progress Indicator Line */}
              <div className="relative w-full h-[2px] bg-black/20">
                <div
                  className="absolute left-0 top-0 h-[3px] -translate-y-[0.5px] bg-black transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Centered Read More Button */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center w-[140px] h-[44px] border border-black text-black font-sans text-[12px] font-normal tracking-[2.4px] uppercase hover:bg-black hover:text-white transition-colors duration-300"
          >
            READ MORE
          </button>
        </div>
      </div>

      {/* All Reviews Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Couple Testimonials"
        >
          <div
            className="bg-white text-black max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-10 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close reviews"
              className="absolute top-5 right-5 p-2 text-black/60 hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="font-sans text-[12px] tracking-[2.4px] uppercase text-black/60 mb-2">
              Kind Words
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-[1.5px] mb-8">
              Love We Get
            </h3>

            <div className="space-y-8 divide-y divide-[#ebe3d6]">
              {testimonials.map((item) => (
                <div key={item.id} className="pt-6 first:pt-0 space-y-3">
                  <p className="font-baskervville text-[15px] leading-[24px] text-[#26211e]">
                    “{item.quote}”
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs tracking-[2px] uppercase text-black/70 font-sans">
                    <span className="font-medium text-black">{item.couple}</span>
                    <span>•</span>
                    <span>{item.venue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
