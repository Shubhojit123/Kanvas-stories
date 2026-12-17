"use client";

import { useEffect, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { CheckCircle2, X } from "lucide-react";

const COUNTRY_CODES = [
  { code: "IN", flag: "🇮🇳", dial: "+91", label: "India (+91)" },
  { code: "US", flag: "🇺🇸", dial: "+1", label: "United States (+1)" },
  { code: "GB", flag: "🇬🇧", dial: "+44", label: "United Kingdom (+44)" },
  { code: "AE", flag: "🇦🇪", dial: "+971", label: "UAE (+971)" },
  { code: "CA", flag: "🇨🇦", dial: "+1", label: "Canada (+1)" },
  { code: "AU", flag: "🇦🇺", dial: "+61", label: "Australia (+61)" },
];

const EVENT_TYPES = [
  "Wedding",
  "Destination Wedding",
  "Pre-Wedding Shoot",
  "Engagement / Ring Ceremony",
  "Sangeet & Reception",
  "Maternity / Portrait",
  "Other",
];

const REFERRAL_SOURCES = [
  "Instagram",
  "Google Search",
  "Friend / Family Referral",
  "Wedding Planner",
  "WedMeGood / WeddingWire",
  "Other",
];

export function InquireForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("IN");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState("");
  const [hearAboutUs, setHearAboutUs] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 4500);
    return () => clearTimeout(timer);
  }, [showToast]);

  const selectedCountry =
    COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  const buildInquirySummary = () => {
    const lines = [
      `Hi Kanvas Stories! New Inquiry from ${firstName} ${lastName}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Phone: ${selectedCountry.dial} ${phone}`,
      `Event Type: ${eventType}`,
      hearAboutUs ? `Heard About Us: ${hearAboutUs}` : null,
      eventDate ? `Event Date: ${eventDate}` : null,
      `Message: ${message}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquire", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: `${selectedCountry.dial} ${phone.trim()}`,
          eventType,
          hearAboutUs,
          eventDate,
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        const errData = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(errData?.error || "Failed to send inquiry.");
      }

      setSubmitted(true);
      setShowToast(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Could not send your inquiry right now. Please try again or reach us via WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const labelClass =
    "block font-sans text-[12px] font-normal tracking-[2.4px] uppercase text-black mb-1.5";
  const inputClass =
    "w-full h-[36px] bg-white border border-[#444444]/25 px-3 font-sans text-[13px] text-black placeholder:text-[#444444]/60 placeholder:tracking-[2.24px] placeholder:uppercase focus:outline-none focus:border-black transition-colors";

  return (
    <section className="w-full bg-white py-16 sm:py-24">
      <div className="max-w-[500px] mx-auto px-6 sm:px-0">
        {submitted ? (
          <div className="border border-[#dac6b0] bg-[#efefef]/40 p-8 text-center space-y-5">
            <div className="flex justify-center">
              <CheckCircle2 className="w-10 h-10 text-black" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl uppercase tracking-[1.5px] text-black">
              Thank You, {firstName}
            </h2>
            <p className="font-baskervville text-[15px] leading-[22px] text-[#26211e]">
              Your inquiry details are ready. Send them directly to our team via
              WhatsApp or Email so we can confirm availability for your dates.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                  buildInquirySummary()
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 bg-black text-white font-sans text-[12px] tracking-[2.24px] uppercase hover:bg-black/85 transition-colors"
              >
                Send via WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                  `Wedding Inquiry - ${firstName} ${lastName}`
                )}&body=${encodeURIComponent(buildInquirySummary())}`}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 border border-black text-black font-sans text-[12px] tracking-[2.24px] uppercase hover:bg-black hover:text-white transition-colors"
              >
                Send via Email
              </a>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-xs font-sans tracking-[2px] uppercase text-black/60 underline underline-offset-4 hover:text-black pt-2"
            >
              Edit Inquiry Details
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name (First / Last) */}
            <div>
              <label className={labelClass}>
                Name <span className="text-[#ea6153]">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First"
                  aria-label="First name"
                  className={inputClass}
                />
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last"
                  aria-label="Last name"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email (Optional) */}
            <div>
              <label htmlFor="inquire-email" className={labelClass}>
                Email 
              </label>
              <input
                id="inquire-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Mobile Phone */}
            <div>
              <label htmlFor="inquire-phone" className={labelClass}>
                Mobile Phone <span className="text-[#ea6153]">*</span>
              </label>
              <div className="flex items-stretch h-[36px]">
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-white border border-[#444444]/25 border-r-0 px-2 text-sm text-black focus:outline-none focus:border-black cursor-pointer"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag}
                    </option>
                  ))}
                </select>
                <span className="inline-flex items-center justify-center px-2.5 bg-white border border-[#444444]/25 border-r-0 font-sans text-[13px] text-[#444444]/75 select-none">
                  {selectedCountry.dial}
                </span>
                <input
                  id="inquire-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 min-w-0 bg-white border border-[#444444]/25 px-3 font-sans text-[13px] text-black focus:outline-none focus:border-black transition-colors"
                />
              </div>
            </div>

            {/* Event Type */}
            <div>
              <label htmlFor="inquire-event-type" className={labelClass}>
                Event Type <span className="text-[#ea6153]">*</span>
              </label>
              <div className="relative">
                <select
                  id="inquire-event-type"
                  required
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className={`${inputClass} appearance-none pr-8 cursor-pointer`}
                >
                  <option value="" disabled />
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 border-l-[4px] border-r-[4px] border-t-[4px] border-l-transparent border-r-transparent border-t-[#999]"
                />
              </div>
            </div>

            {/* How did you hear about us? */}
            <div>
              <label htmlFor="inquire-referral" className={labelClass}>
                How did you hear about us?
              </label>
              <div className="relative">
                <select
                  id="inquire-referral"
                  value={hearAboutUs}
                  onChange={(e) => setHearAboutUs(e.target.value)}
                  className={`${inputClass} appearance-none pr-8 cursor-pointer`}
                >
                  <option value="" />
                  {REFERRAL_SOURCES.map((source) => (
                    <option key={source} value={source}>
                      {source}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 border-l-[4px] border-r-[4px] border-t-[4px] border-l-transparent border-r-transparent border-t-[#999]"
                />
              </div>
            </div>

            {/* Date Of Your Event */}
            <div>
              <label htmlFor="inquire-date" className={labelClass}>
                Date Of Your Event
              </label>
              <input
                id="inquire-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-[180px] h-[36px] bg-white border border-[#444444]/25 px-3 font-sans text-[13px] text-black focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="inquire-message" className={labelClass}>
                Message <span className="text-[#ea6153]">*</span>
              </label>
              <textarea
                id="inquire-message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full min-h-[82px] bg-white border border-[#444444]/25 p-3 font-sans text-[13px] text-black focus:outline-none focus:border-black transition-colors resize-y"
              />
            </div>

            {submitError && (
              <p className="text-xs font-sans text-[#ea6153] text-center">
                {submitError}
              </p>
            )}

            {/* Submit Button */}
            <div className="pt-8 flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center px-[18px] py-[9px] bg-white border border-black font-sans text-[13px] sm:text-[14px] font-normal tracking-[2.24px] uppercase text-black hover:bg-black hover:text-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 max-w-sm bg-black text-white border border-[#dac6b0] px-5 py-4 shadow-2xl flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          <CheckCircle2 className="w-5 h-5 text-[#dac6b0] shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="font-sans text-[11px] tracking-[2.2px] uppercase text-white">
              Message Sent
            </p>
            <p className="font-baskervville text-[13px] leading-[18px] text-white/80 mt-0.5">
              Your inquiry has been sent. We&apos;ll be in touch soon.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            aria-label="Close notification"
            className="text-white/60 hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
