"use client";

import {motion} from "framer-motion";
import {
  ArrowRight,
  Plane,
  MapPinned,
  Hotel,
  FileCheck,
  Compass,
  Luggage,
  BadgeCheck,
  Star,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Domestic Tour Packages in India",
    category: "BESTSELLER",
    image: "/images/domestic_international.png",
    description:
      "Goa beach trip, Manali honeymoon package, Kashmir family tour or Kerala holiday — fully customized domestic packages built around your dates and budget.",
    icon: MapPinned,
    link: "/packages",
    price: "From ₹9,999/-",
  },
  {
    number: "02",
    title: "Flight Ticket Booking",
    category: "FLIGHTS",
    image: "/images/flight-ticket-booking.png",
    description:
      "Domestic and international flights at honest fares. Compare routes, pick convenient timings, and get instant confirmation in your inbox.",
    icon: Plane,
    link: "/flights",
    price: "Best Fare Promise",
  },
  {
    number: "03",
    title: "International Holiday Packages",
    category: "ABROAD",
    image: "/images/complete-travel.png",
    description:
      "Dubai, Thailand, Bali, Singapore & more. Flights, hotels, visa and sightseeing — one booking for your complete international trip.",
    icon: Compass,
    link: "/packages",
    price: "From ₹49,999/-",
  },
  {
    number: "04",
    title: "Visa Assistance & Support",
    category: "VISA HELP",
    image: "/images/domestic_international.png",
    description:
      "Confused about visa documents? We guide you on requirements, paperwork and application steps, so your international journey starts stress-free.",
    icon: FileCheck,
    link: "/visa-assistance",
    price: "Expert Guidance",
  },
  {
    number: "05",
    title: "Hotels & Stays Across India",
    category: "STAYS",
    image: "/images/hotel-management.png",
    description:
      "From budget family stays to premium resorts — handpicked hotels that match your budget, location and travel style. No hidden charges.",
    icon: Hotel,
    link: "/hotels",
    price: "Handpicked Stays",
  },
  {
    number: "06",
    title: "Custom Itineraries & Group Trips",
    category: "CUSTOM MADE",
    image: "/images/digital-service.png",
    description:
      "Honeymoon, family reunion or corporate group trip? Tell us your dates and budget, we will build a complete itinerary just for you.",
    icon: Luggage,
    link: "/custom-itineraries",
    price: "Made For You",
  },
];

export default function WhatWeDo() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#EEF5F9] py-16 sm:py-20 lg:py-24"
    >
      {/* Website color blobs */}
      <div className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-[#2F6FA3]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#F0A030]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading - SEO */}
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.6}}
          viewport={{once: true}}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D5E4EC] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2F6FA3] shadow-sm">
            <BadgeCheck size={15} />
            Our Travel Services • Since 2018
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F2742] sm:text-4xl lg:text-[3.2rem]">
            Everything You Need for Your Next{" "}
            <span className="italic text-[#2F6FA3]">Domestic Trip</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text- leading-7 text-[#3F5870] sm:text-base sm:leading-8">
            From Goa to Manali, flights to hotels — Dream Sky Airways plans your
            whole trip in one place. Affordable, safe, and fully customized.
          </p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-2">
            <span className="h-1 w-10 rounded-full bg-[#0F2742]" />
            <span className="h-1 w-3 rounded-full bg-[#F0A030]" />
            <span className="h-1 w-3 rounded-full bg-[#2F6FA3]" />
          </div>
        </motion.div>

        {/* Services grid - NEW CARD DESIGN */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.number}
                initial={{opacity: 0, y: 28}}
                whileInView={{opacity: 1, y: 0}}
                transition={{duration: 0.5, delay: (index % 3) * 0.1}}
                viewport={{once: true, amount: 0.15}}
                whileHover={{y: -8}}
                className="group relative flex flex-col overflow-hidden rounded- bg-white shadow-[0_10px_35px_rgba(15,39,66,0.08)] ring-1 ring-[#D5E4EC] transition-all duration-300 hover:shadow-[0_25px_50px_rgba(15,39,66,0.16)] hover:ring-[#2F6FA3]/30"
              >
                {/* Image with curved bottom + badges */}
                <div className="relative h-52 shrink-0 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title + " - Dream Sky Airways"}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[0.5deg]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2742]/70 via-transparent to-[#0F2742]/10" />

                  {/* Top row */}
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text- font-extrabold tracking-wider text-[#0F2742]">
                      {service.number}
                    </span>
                    <span className="rounded-full bg-[#F0A030] px-3 py-1 text- font-bold tracking-[0.15em] text-white shadow-md">
                      {service.category}
                    </span>
                  </div>

                  {/* Price floating pill */}
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text- font-bold text-[#0F2742] shadow-lg">
                    <Star size={13} className="fill-[#F0A030] text-[#F0A030]" />
                    {service.price}
                  </span>

                  {/* Curved bottom */}
                  <svg
                    className="absolute -bottom- left-0 h-6 w-full text-white"
                    viewBox="0 0 100 20"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 20 Q50 -5 100 20 L100 20 L0 20 Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>

                {/* Floating Icon - overlapping */}
                <div className="relative z-10 -mt-9 px-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2742] text-white shadow-[0_12px_25px_rgba(15,39,66,0.35)] ring-4 ring-white transition-colors duration-300 group-hover:bg-[#F0A030] group-hover:text-[#0F2742]">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
                  <h3 className="text- font-bold leading-snug text-[#0F2742] transition-colors group-hover:text-[#2F6FA3]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-7 text-[#3F5870]">
                    {service.description}
                  </p>

                  {/* Divider with dots */}
                  <div className="my-5 flex items-center gap-1.5">
                    <span className="h- w-8 rounded-full bg-[#F0A030]" />
                    <span className="h- w-2 rounded-full bg-[#D5E4EC]" />
                    <span className="h- flex-1 rounded-full bg-[#EEF5F9]" />
                  </div>

                  {/* Full width CTA */}
                  <a
                    href={service.link}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EEF5F9] py-3 text-sm font-bold text-[#0F2742] transition-all duration-300 group-hover:bg-[#0F2742] group-hover:text-white"
                  >
                    View Details
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#F0A030]"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA - Website Style */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.5}}
          viewport={{once: true}}
          className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[1.75rem] bg-[#0F2742] p-7 text-center sm:mt-16 sm:flex-row sm:p-10 sm:text-left"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0A030]">
              1,000+ Travellers • 500+ Packages • 24x7 Support
            </p>
            <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Ready to plan your next trip?
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Price, booking, cancellation ya visa — sab jawab yahan milenge.
              Aur kuch puchna ho to hum 24x7 available hain.
            </p>
          </div>

          <div className="flex shrink-0 flex-col sm:flex-row gap-3">
            <a
              href="/packages"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F0A030] px-6 py-3.5 text-sm font-bold text-[#0F2742] hover:bg-white"
            >
              Explore Packages <ArrowRight size={18} />
            </a>
            <a
              href="tel:+917291000329"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold text-white"
            >
              Call +91 72910 00329
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
