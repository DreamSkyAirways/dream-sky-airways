"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plane,
  Car,
  Compass,
  Mountain,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Send,
  X,
  MapPin,
  CalendarDays,
  Heart,
  Hotel,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface TravelOffering {
  name: string;
  duration: string;
  price: string;
  description: string;
}

interface TravelService {
  id: string;
  code: string;
  badge: string;
  title: string;
  startingPrice: string;
  shortDesc: string;
  icon: LucideIcon;
  providesList: string[];
  featuresList: string[];
  popularOfferings: TravelOffering[];
}

const SERVICES: TravelService[] = [
  {
    id: "holiday-packages",
    code: "01",
    badge: "Discover Your Next Escape",
    title: "HOLIDAY PACKAGES",
    startingPrice: "Customised Pricing",
    shortDesc:
      "Explore memorable holidays with personalised itineraries, comfortable stays and experiences suited to your travel plans.",
    icon: Compass,
    providesList: [
      "Customised domestic and international holiday packages",
      "Family vacations, couple getaways and group holidays",
      "Destination sightseeing and local experiences",
      "Hotel and accommodation arrangements",
      "Travel itineraries based on your interests and schedule",
      "Trip planning assistance before your journey",
    ],
    featuresList: [
      "Personalised holiday itineraries",
      "Flexible destination choices",
      "Family and group travel options",
      "Assistance with trip planning",
    ],
    popularOfferings: [
      {
        name: "Kerala Backwaters Escape",
        duration: "6 Days / 5 Nights",
        price: "Request a quote",
        description:
          "Discover Kerala's backwaters, scenic landscapes, local culture and relaxing holiday experiences.",
      },
      {
        name: "Goa Beach Holiday",
        duration: "4 Days / 3 Nights",
        price: "Request a quote",
        description:
          "Plan a beach getaway with sightseeing, leisure time and optional local experiences.",
      },
      {
        name: "Golden Triangle Tour",
        duration: "5 Days / 4 Nights",
        price: "Request a quote",
        description:
          "Explore Delhi, Agra and Jaipur through a cultural and heritage-focused itinerary.",
      },
    ],
  },
  {
    id: "domestic-tours",
    code: "02",
    badge: "Explore Incredible India",
    title: "DOMESTIC TOUR PACKAGES",
    startingPrice: "Customised Pricing",
    shortDesc:
      "Discover India's mountains, beaches, heritage cities and cultural destinations with thoughtfully planned trips.",
    icon: MapPin,
    providesList: [
      "Domestic tours across popular Indian destinations",
      "Himachal Pradesh, Kashmir and Uttarakhand holidays",
      "Rajasthan heritage and cultural experiences",
      "Kerala, Goa and coastal holiday planning",
      "Local sightseeing and transfer arrangements",
      "Custom itineraries for families, couples and groups",
    ],
    featuresList: [
      "Multiple Indian destinations",
      "Flexible trip duration",
      "Sightseeing arrangements",
      "Options for different travel styles",
    ],
    popularOfferings: [
      {
        name: "Kashmir Valley Holiday",
        duration: "6 Days / 5 Nights",
        price: "Request a quote",
        description:
          "Explore Kashmir's mountain scenery, valleys and local attractions.",
      },
      {
        name: "Manali Mountain Escape",
        duration: "5 Days / 4 Nights",
        price: "Request a quote",
        description:
          "Enjoy mountain views, local sightseeing and a refreshing Himalayan getaway.",
      },
      {
        name: "Jaipur Heritage Tour",
        duration: "3 Days / 2 Nights",
        price: "Request a quote",
        description:
          "Discover Rajasthan's architecture, heritage attractions and local cuisine.",
      },
    ],
  },
  {
    id: "flight-booking",
    code: "03",
    badge: "Travel Connections",
    title: "FLIGHT BOOKING",
    startingPrice: "Fare on Request",
    shortDesc:
      "Plan domestic and international journeys with flight search assistance and travel booking support.",
    icon: Plane,
    providesList: [
      "Domestic flight booking assistance",
      "International flight booking assistance",
      "Flight options based on route and travel dates",
      "Fare and schedule comparison assistance",
      "Support with booking-related queries",
      "Guidance regarding airline baggage and cancellation rules",
    ],
    featuresList: [
      "Domestic and international routes",
      "Travel-date based options",
      "Booking assistance",
      "Airline policy guidance",
    ],
    popularOfferings: [
      {
        name: "Domestic Flight Booking",
        duration: "India",
        price: "Fare on Request",
        description:
          "Explore flight options for your preferred Indian destination and travel date.",
      },
      {
        name: "International Flight Booking",
        duration: "International",
        price: "Fare on Request",
        description:
          "Find suitable international flight options for your planned journey.",
      },
    ],
  },
  {
    id: "cab-transfers",
    code: "04",
    badge: "Comfortable Road Travel",
    title: "CAB & TRANSFER SERVICES",
    startingPrice: "Fare on Request",
    shortDesc:
      "Arrange convenient local transfers, airport pickups and outstation journeys for holidays and business trips.",
    icon: Car,
    providesList: [
      "Airport pickup and drop arrangements",
      "Local sightseeing transfers",
      "Outstation one-way and round-trip cab enquiries",
      "Family and group vehicle options, subject to availability",
      "Hotel-to-destination transfer planning",
      "Travel itinerary and transfer coordination",
    ],
    featuresList: [
      "Local and outstation travel",
      "Pickup and drop arrangements",
      "Family travel options",
      "Advance booking enquiries",
    ],
    popularOfferings: [
      {
        name: "Airport Transfer",
        duration: "Pickup / Drop",
        price: "Request a quote",
        description:
          "Arrange a pickup or drop based on your location, travel time and vehicle needs.",
      },
      {
        name: "Outstation Cab",
        duration: "One-way / Round Trip",
        price: "Request a quote",
        description:
          "Plan road journeys for weekend trips, sightseeing and family holidays.",
      },
    ],
  },
  {
    id: "adventure-tours",
    code: "05",
    badge: "For the Love of Adventure",
    title: "ADVENTURE & HONEYMOON TOURS",
    startingPrice: "Customised Pricing",
    shortDesc:
      "Plan romantic escapes and outdoor adventures, from Himalayan holidays to relaxing couple getaways.",
    icon: Mountain,
    providesList: [
      "Honeymoon and romantic holiday planning",
      "Mountain and nature-focused itineraries",
      "Leh-Ladakh and Spiti Valley trip enquiries",
      "Adventure activities subject to destination availability",
      "Accommodation and sightseeing coordination",
      "Customised trips for couples and small groups",
    ],
    featuresList: [
      "Romantic getaway options",
      "Mountain and nature holidays",
      "Flexible itinerary planning",
      "Activity and stay coordination",
    ],
    popularOfferings: [
      {
        name: "Leh-Ladakh Adventure",
        duration: "8 Days / 7 Nights",
        price: "Request a quote",
        description:
          "Plan a Himalayan journey with destination sightseeing and accommodation options.",
      },
      {
        name: "Kashmir Couple Getaway",
        duration: "5 Days / 4 Nights",
        price: "Request a quote",
        description:
          "Enjoy mountain scenery, relaxed sightseeing and a personalised romantic itinerary.",
      },
      {
        name: "Mussoorie Hill Escape",
        duration: "3 Days / 2 Nights",
        price: "Request a quote",
        description:
          "Experience a refreshing hill-station break with scenic views and local attractions.",
      },
    ],
  },
];

const additionalServices = [
  {
    icon: Hotel,
    title: "Hotel Reservations",
    description:
      "Find accommodation options suited to your destination, budget and travel dates.",
  },
  {
    icon: Heart,
    title: "Honeymoon Planning",
    description:
      "Plan a romantic getaway with personalised destinations and experiences.",
  },
  {
    icon: Users,
    title: "Family & Group Trips",
    description:
      "Coordinate travel plans for families, friends and group holidays.",
  },
];

type InquirySelection = {
  title: string;
  service: string;
};

export default function Details() {
  const [expandedId, setExpandedId] = useState<string | null>("holiday-packages");
  const [inquiry, setInquiry] = useState<InquirySelection | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!inquiry) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setInquiry(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [inquiry]);

  const openInquiry = (title: string, service: string) => {
    setInquiry({ title, service });
  };

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!inquiry || submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const date = String(formData.get("date") || "");
    const travellers = String(formData.get("travellers") || "");
    const message = String(formData.get("message") || "").trim();

    const subject = `Travel enquiry: ${inquiry.title}`;

    const body = [
      "Travel enquiry for Dream Sky Airways",
      "",
      `Service: ${inquiry.service}`,
      `Package / Request: ${inquiry.title}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Preferred travel date: ${date || "Not specified"}`,
      `Number of travellers: ${travellers || "Not specified"}`,
      "",
      "Additional details:",
      message || "None provided",
    ].join("\n");

    const mailtoUrl =
      `mailto:support@dreamskyairways.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setSubmitting(true);
    window.location.href = mailtoUrl;
    setSubmitting(false);
    setInquiry(null);
  };

  return (
    <section
      id="travel-services"
      className="relative w-full overflow-hidden bg-[#f7faf8] px-4 py-16 sm:px-6 sm:py-20 lg:px-10"
    >
      {/* Soft background blobs */}
      <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full bg-[#d4ebe3]/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-[380px] w-[380px] rounded-full bg-[#f8e6d4]/35 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6e8df] bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a7a6c] shadow-sm backdrop-blur-sm">
            <Sparkles size={13} className="text-[#e88b42]" />
            Travel Experiences by Dream Sky Airways
          </div>

          <h2 className="text-[2rem] font-bold leading-[1.15] tracking-tight text-[#163832] sm:text-4xl lg:text-[2.75rem]">
            Find the Right Trip
            <span className="mt-1.5 block text-[#0a7a6c]">
              for Your Next Adventure
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-7 text-[#5c6f67]">
            From holiday packages and cultural tours to comfortable transfers
            and mountain adventures — travel services designed around your
            destination and preferences.
          </p>
        </div>

        {/* Service Accordion */}
        <div className="space-y-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            const isExpanded = expandedId === service.id;

            return (
              <article
                key={service.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isExpanded
                    ? "border-[#0a7a6c]/30 shadow-lg shadow-[#163832]/[0.06]"
                    : "border-[#e4ebe6] shadow-sm hover:border-[#0a7a6c]/25 hover:shadow-md"
                }`}
              >
                {/* Header button */}
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`details-${service.id}`}
                  onClick={() => setExpandedId(isExpanded ? null : service.id)}
                  className="group flex w-full items-start gap-4 p-5 text-left sm:items-center sm:gap-6 sm:p-6 lg:p-7"
                >
                  {/* Code + Icon */}
                  <div className="flex shrink-0 flex-col items-center gap-3 sm:flex-row sm:gap-4">
                    <span
                      className={`font-mono text-xl font-bold tabular-nums sm:text-2xl ${
                        isExpanded ? "text-[#0a7a6c]" : "text-[#a3b5ab]"
                      }`}
                    >
                      {service.code}
                    </span>
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                        isExpanded
                          ? "bg-[#0a7a6c] text-white"
                          : "bg-[#eef6f2] text-[#0a7a6c] group-hover:bg-[#e2f0ea]"
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  {/* Title + desc */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#eef6f2] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#2d5c4e]">
                        {service.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-[#163832] sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-[#5c6f67]">
                      {service.shortDesc}
                    </p>
                  </div>

                  {/* Price + chevron */}
                  <div className="hidden shrink-0 flex-col items-end gap-3 sm:flex">
                    <div className="text-right">
                      <p className="text-[11px] font-medium text-[#7a8f85]">
                        Pricing
                      </p>
                      <p className="text-sm font-bold text-[#0a7a6c]">
                        {service.startingPrice}
                      </p>
                    </div>
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                        isExpanded
                          ? "border-[#0a7a6c] bg-[#0a7a6c] text-white"
                          : "border-[#d8e5de] bg-[#f7faf8] text-[#2d5c4e]"
                      }`}
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </div>

                  {/* Mobile chevron */}
                  <div
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border sm:hidden ${
                      isExpanded
                        ? "border-[#0a7a6c] bg-[#0a7a6c] text-white"
                        : "border-[#d8e5de] bg-[#f7faf8] text-[#2d5c4e]"
                    }`}
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Expanded content */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`details-${service.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#e4ebe6] bg-[#fbfdfb] px-5 pb-6 pt-6 sm:px-6 lg:px-7">
                        {/* What we provide */}
                        <div>
                          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a7a6c]">
                            How We Can Help
                          </p>
                          <div className="grid gap-2.5 sm:grid-cols-2">
                            {service.providesList.map((item) => (
                              <div
                                key={item}
                                className="flex items-start gap-2.5 rounded-xl border border-[#e4ebe6] bg-white px-3.5 py-3"
                              >
                                <CheckCircle2
                                  size={16}
                                  className="mt-0.5 shrink-0 text-[#0a7a6c]"
                                />
                                <span className="text-[13px] leading-5 text-[#3d5249]">
                                  {item}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Highlights */}
                        <div className="mt-7">
                          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a7a6c]">
                            Travel Planning Highlights
                          </p>
                          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                            {service.featuresList.map((feature) => (
                              <div
                                key={feature}
                                className="flex items-start gap-2 rounded-xl bg-[#eef6f2] px-3.5 py-3"
                              >
                                <Sparkles
                                  size={14}
                                  className="mt-0.5 shrink-0 text-[#e88b42]"
                                />
                                <span className="text-[13px] font-medium leading-5 text-[#2d5c4e]">
                                  {feature}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Popular offerings */}
                        <div className="mt-8">
                          <div className="mb-4 flex items-end justify-between">
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a7a6c]">
                                Get Inspired
                              </p>
                              <h4 className="mt-1 text-lg font-bold text-[#163832]">
                                Popular trip ideas
                              </h4>
                            </div>
                          </div>

                          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {service.popularOfferings.map((offering) => (
                              <div
                                key={offering.name}
                                className="flex flex-col rounded-xl border border-[#e4ebe6] bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#7a8f85]">
                                    <CalendarDays size={12} />
                                    {offering.duration}
                                  </span>
                                  <MapPin size={14} className="text-[#e88b42]" />
                                </div>

                                <h5 className="mt-3 text-[15px] font-bold leading-snug text-[#163832]">
                                  {offering.name}
                                </h5>

                                <p className="mt-2 flex-1 text-[13px] leading-5 text-[#5c6f67]">
                                  {offering.description}
                                </p>

                                <div className="mt-4 border-t border-[#eef2f0] pt-3">
                                  <p className="text-[11px] font-medium text-[#7a8f85]">
                                    Pricing
                                  </p>
                                  <p className="mt-0.5 text-sm font-bold text-[#0a7a6c]">
                                    {offering.price}
                                  </p>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      openInquiry(offering.name, service.title)
                                    }
                                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0a7a6c] px-3 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#08685c]"
                                  >
                                    Enquire About This Trip
                                    <ArrowRight size={14} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* CTA bar */}
                        <div className="mt-7 flex flex-col gap-4 rounded-xl bg-[#163832] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <h4 className="text-[15px] font-bold text-white">
                              Need a customised travel plan?
                            </h4>
                            <p className="mt-1 text-[13px] text-white/65">
                              Share your preferences and enquire about{" "}
                              {service.title.toLowerCase()}.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              openInquiry(service.title, service.title)
                            }
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#e88b42] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#d9782f]"
                          >
                            Request an Enquiry
                            <Send size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>

        {/* Additional services */}
        <div className="mt-16">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a7a6c]">
              More Ways to Travel
            </p>
            <h3 className="mt-2 text-2xl font-bold text-[#163832]">
              Travel Planning for Every Occasion
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {additionalServices.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#e4ebe6] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#0a7a6c]/20 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef6f2] text-[#0a7a6c] transition group-hover:bg-[#0a7a6c] group-hover:text-white">
                    <Icon size={20} />
                  </div>
                  <h4 className="mt-4 text-[15px] font-bold text-[#163832]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-5 text-[#5c6f67]">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => openInquiry(item.title, item.title)}
                    className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0a7a6c] transition hover:text-[#e88b42]"
                  >
                    Make an enquiry
                    <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Enquiry Modal */}
      <AnimatePresence>
        {inquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setInquiry(null);
            }}
            className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-[#0f2a25]/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="travel-inquiry-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-[#e4ebe6] bg-white shadow-2xl"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between border-b border-[#eef2f0] px-6 py-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a7a6c]">
                    Dream Sky Airways
                  </p>
                  <h3
                    id="travel-inquiry-title"
                    className="mt-1 text-xl font-bold text-[#163832]"
                  >
                    Travel Enquiry
                  </h3>
                  <p className="mt-1 text-sm text-[#5c6f67]">
                    Tell us a little about your travel plans.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInquiry(null)}
                  aria-label="Close enquiry form"
                  className="rounded-full bg-[#f0f5f2] p-2 text-[#2d5c4e] transition hover:bg-[#e4ebe6]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-6 pb-6 pt-5">
                {/* Selected service chip */}
                <div className="mb-5 rounded-xl bg-[#eef6f2] px-4 py-3">
                  <p className="text-[11px] font-medium text-[#7a8f85]">
                    Selected service
                  </p>
                  <p className="mt-0.5 font-semibold text-[#163832]">
                    {inquiry.service}
                  </p>
                  <p className="text-sm text-[#0a7a6c]">{inquiry.title}</p>
                </div>

                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="travel-name"
                      className="mb-1.5 block text-[13px] font-semibold text-[#25443d]"
                    >
                      Full name *
                    </label>
                    <input
                      id="travel-name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-[#d8e5de] bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-[#163832] outline-none transition focus:border-[#0a7a6c] focus:ring-2 focus:ring-[#0a7a6c]/15"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="travel-phone"
                        className="mb-1.5 block text-[13px] font-semibold text-[#25443d]"
                      >
                        Phone number *
                      </label>
                      <input
                        id="travel-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="Enter phone number"
                        className="w-full rounded-xl border border-[#d8e5de] bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-[#163832] outline-none transition focus:border-[#0a7a6c] focus:ring-2 focus:ring-[#0a7a6c]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="travel-email"
                        className="mb-1.5 block text-[13px] font-semibold text-[#25443d]"
                      >
                        Email address
                      </label>
                      <input
                        id="travel-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#d8e5de] bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-[#163832] outline-none transition focus:border-[#0a7a6c] focus:ring-2 focus:ring-[#0a7a6c]/15"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="travel-date"
                        className="mb-1.5 block text-[13px] font-semibold text-[#25443d]"
                      >
                        Preferred travel date
                      </label>
                      <input
                        id="travel-date"
                        name="date"
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full rounded-xl border border-[#d8e5de] bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-[#163832] outline-none transition focus:border-[#0a7a6c] focus:ring-2 focus:ring-[#0a7a6c]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="travel-travellers"
                        className="mb-1.5 block text-[13px] font-semibold text-[#25443d]"
                      >
                        Number of travellers
                      </label>
                      <select
                        id="travel-travellers"
                        name="travellers"
                        defaultValue="2"
                        className="w-full rounded-xl border border-[#d8e5de] bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-[#163832] outline-none transition focus:border-[#0a7a6c] focus:ring-2 focus:ring-[#0a7a6c]/15"
                      >
                        <option value="1">1 traveller</option>
                        <option value="2">2 travellers</option>
                        <option value="3-5">3–5 travellers</option>
                        <option value="6-10">6–10 travellers</option>
                        <option value="10+">More than 10</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="travel-message"
                      className="mb-1.5 block text-[13px] font-semibold text-[#25443d]"
                    >
                      Destination or other requirements
                    </label>
                    <textarea
                      id="travel-message"
                      name="message"
                      rows={3}
                      placeholder="Tell us your destination, budget or preferences..."
                      className="w-full resize-y rounded-xl border border-[#d8e5de] bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-[#163832] outline-none transition focus:border-[#0a7a6c] focus:ring-2 focus:ring-[#0a7a6c]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0a7a6c] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#08685c] disabled:opacity-60"
                  >
                    Prepare Email Enquiry
                    <Send size={15} />
                  </button>

                  <p className="text-center text-[11px] leading-4 text-[#7a8f85]">
                    This opens your default email application with the enquiry
                    details prepared. You must send the email to complete the
                    request.
                  </p>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}