"use client";

import { Award, MapPinned, Plane, Users, ChevronDown } from "lucide-react";
import { useState } from "react";

const SERIF = "'Fraunces', 'Iowan Old Style', Georgia, serif";

/**
 * SEO notes
 * - Letter-by-letter animation hata diya. Screen reader aur crawler ko
 *   "O U R A C H I E V..." jaisa alag-alag letters dikhte the. Ab ek asli h2 hai.
 * - Stats <dl> mein hain (value + label ka proper relation).
 * - FAQ ke jawab HTML mein hamesha maujood hain, aur FAQPage JSON-LD bhi hai.
 * - Sirf wahi numbers aur claims rakho jo sach hon.
 */
const stats = [
  {
    icon: Users,
    value: "10K+",
    label: "Travellers booked with us",
    subtext: "Families, couples and groups, in India and abroad",
  },
  {
    icon: Plane,
    value: "500+",
    label: "Holiday packages to choose from",
    subtext: "Flight and hotel combinations at different budgets",
  },
  {
    icon: MapPinned,
    value: "50+",
    label: "Destinations covered",
    subtext: "From hill stations and beaches to Dubai and Bangkok",
  },
  {
    icon: Award,
    value: "99%",
    label: "Guests rated their trip positively",
    subtext: "Based on post-trip feedback and repeat bookings",
  },
];

const faqs = [
  {
    question: "Can you build a holiday package around my dates and budget?",
    answer:
      "Yes. Share your travel dates, number of travellers and a rough budget, and we will put together a domestic or international itinerary that fits, including flights, hotels and sightseeing.",
  },
  {
    question: "Is it possible to book only a flight or only a hotel?",
    answer:
      "Yes. You can buy a flight ticket or a hotel room on its own, or combine them into a package when you want everything under one booking.",
  },
  {
    question: "Do you have special rates for groups and corporate travel?",
    answer:
      "Yes. Family reunions, office trips and large groups can get discounted rates. Send us the group size and dates to receive a quote.",
  },
  {
    question: "Who do I contact if my plans change during the trip?",
    answer:
      "Our support team can help before, during and after your journey. Use the phone or chat details on your booking confirmation to reach them.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const Statistics = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="stats-heading"
      className="mx-auto w-full max-w-[1700px] px-4 py-12 sm:px-8 sm:py-20 lg:px-12 xl:px-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="rounded-3xl bg-stone-100 px-6 py-12 text-stone-900 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        {/* Heading + intro */}
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2
            id="stats-heading"
            className="text-3xl font-medium leading-tight tracking-tight sm:text-5xl"
            style={{ fontFamily: SERIF }}
          >
            10,000+ travellers have booked flights and holidays with us
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-stone-600">
            Numbers do not plan a trip, but they show what you can expect:
            a wide choice of packages, destinations across India and abroad,
            and guests who come back to book again.
          </p>
        </div>

        {/* Stats */}
        <dl className="mt-12 grid grid-cols-2 gap-y-10 lg:mt-16 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label, subtext }, i) => (
            <div
              key={label}
              className={`px-4 sm:px-8 ${
                i % 2 === 1 ? "border-l border-stone-300" : ""
              } ${i > 0 ? "lg:border-l lg:border-stone-300" : ""} ${
                i === 0 ? "pl-0 sm:pl-0 lg:pl-0" : ""
              }`}
            >
              <Icon className="h-6 w-6 text-indigo-700" aria-hidden="true" />
              <dd
                className="mt-4 text-4xl font-semibold tracking-tight text-stone-900 sm:text-6xl"
                style={{ fontFamily: SERIF }}
              >
                {value}
              </dd>
              <dt className="mt-2 text-sm font-semibold text-stone-900 sm:text-base">
                {label}
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm">
                {subtext}
              </dd>
            </div>
          ))}
        </dl>

        {/* FAQ */}
        <div className="mt-14 grid gap-8 border-t border-stone-300 pt-12 lg:mt-20 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <div className="lg:col-span-4">
            <h3
              className="text-2xl font-medium leading-tight tracking-tight sm:text-3xl"
              style={{ fontFamily: SERIF }}
            >
              Questions travellers ask before booking
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Quick answers on custom packages, separate bookings, group rates
              and support.
            </p>
          </div>

          <ul className="divide-y divide-stone-300 border-y border-stone-300 lg:col-span-8">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <li key={faq.question}>
                  <h4>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 sm:text-lg"
                    >
                      {faq.question}
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-indigo-700 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h4>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] pb-5 opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden text-sm leading-relaxed text-stone-600 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
