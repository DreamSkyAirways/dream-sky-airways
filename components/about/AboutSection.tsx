"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  Eye,
  ShieldCheck,
  Plane,
  Hotel,
  FileCheck2,
  Luggage,
  MapPin,
  Star,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";

const TRAVEL_IMAGE =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85";

const display = { fontFamily: "var(--font-display, Georgia, 'Times New Roman', serif)" };
const body = { fontFamily: "var(--font-body, system-ui, -apple-system, 'Segoe UI', sans-serif)" };

const principles = [
  {
    icon: Compass,
    title: "Why We Exist",
    text: "Planning a trip should feel exciting, not stressful. We bring flights, hotels, and visas together so one expert team handles your entire domestic holiday from start to finish.",
  },
  {
    icon: Eye,
    title: "Where We Are Headed",
    text: "To become India's most loved travel brand for domestic holidays — the first name travellers think of for Goa, Manali, Kashmir, and Kerala tour packages.",
  },
  {
    icon: ShieldCheck,
    title: "How We Work",
    text: "You get honest pricing, itineraries built around your budget, and a real human to talk to before, during, and after your trip. No hidden charges, no confusion.",
  },
];

const services = [
  {
    icon: Luggage,
    name: "Domestic Tour Packages",
    note: "Goa, Manali, Kashmir, Kerala, Rajasthan & more — fully customized",
    tag: "Most Popular",
  },
  {
    icon: Plane,
    name: "Flight Booking Assistance",
    note: "Best fare options with easy rescheduling support",
    tag: "",
  },
  {
    icon: Hotel,
    name: "Hotel Stays in India",
    note: "Handpicked stays from budget to luxury, as per your style",
    tag: "",
  },
  {
    icon: FileCheck2,
    name: "Custom Itineraries",
    note: "Trips built around your dates, budget & travel style",
    tag: "Custom Made",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Dream Sky Airways",
  foundingDate: "2018",
  description:
    "Best domestic tour packages in India since 2018. Affordable Goa trip, Manali honeymoon package, Kashmir & Kerala tour packages with flight, hotel and custom itinerary support.",
  areaServed: "IN",
  knowsAbout: [
    "Domestic Tour Packages India",
    "Goa Tour Package",
    "Manali Honeymoon Package",
    "Kashmir Tour Package",
    "Kerala Holiday Package",
    "Flight Booking",
    "Hotel Booking",
    "Customized Itineraries",
  ],
};

export default function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#f6f9fb] text-[#0f2742] overflow-hidden"
      style={body}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ───────── HERO - MODERN ───────── */}
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:pb-20 lg:pt-16">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#d5e4ec] px-4 py-1.5 text- font-semibold text-[#2f6fa3] shadow-sm">
            <BadgeCheck size={16} /> Trusted Since 2018 • 100% Customized Trips
          </span>

          <h1
            id="about-heading"
            className="mt-5 text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.2rem]"
            style={display}
          >
            Best Domestic Tour Packages in India,{" "}
            <span className="text-[#2f6fa3] italic">Made Just For You.</span>
          </h1>

          <p className="mt-6 max-w-xl text- leading-8 text-[#3f5870]">
            Since 2018, we have been winning the trust of travellers across India. Whether it is a beach trip to Goa, a honeymoon package to Manali, or a family vacation in Kashmir — we make every domestic trip <strong className="text-[#0f2742]">affordable, safe, and fully customized</strong> for you.
          </p>

          {/* Stats */}
          <div className="mt-8 flex gap-8">
            <div>
              <p className="text-2xl font-bold">7+ Years</p>
              <p className="text-sm text-[#3f5870]">Travel Experience</p>
            </div>
            <div className="border-l border-[#c8dbe6] pl-8">
              <p className="text-2xl font-bold flex items-center gap-1">4.9 <Star size={18} className="fill-[#f0a030] text-[#f0a030]" /></p>
              <p className="text-sm text-[#3f5870]">Traveller Rating</p>
            </div>
            <div className="border-l border-[#c8dbe6] pl-8">
              <p className="text-2xl font-bold">24x7</p>
              <p className="text-sm text-[#3f5870]">Trip Support</p>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="/packages"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0f2742] px-7 py-3.5 text-base font-semibold text-white transition-all hover:bg-[#1c4470] hover:gap-3"
            >
              Explore Domestic Packages <ArrowRight size={18} />
            </a>
            <a
              href="#services"
              className="rounded-full bg-white border border-[#d5e4ec] px-7 py-3.5 text-base font-semibold text-[#0f2742] hover:border-[#0f2742]"
            >
              Plan My Trip
            </a>
          </div>
        </motion.div>

        {/* Modern Image Card */}
        <div className="relative mx-auto w-full max-w-">
          <div className="relative overflow-hidden rounded- shadow-[0_30px_60px_-20px_rgba(15,39,66,0.35)]">
            <img
              src={TRAVEL_IMAGE}
              alt="Best domestic tour packages in India - Goa beach holiday"
              width={1200}
              height={1400}
              className="aspect-[4/4.4] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f2742]/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div className="text-white">
                <p className="flex items-center gap-1 text-sm font-medium"><MapPin size={14} /> Goa • Manali • Kashmir</p>
                <p className="mt-1 text-xl font-semibold" style={display}>Your next trip starts here</p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0f2742]">From ₹9,999/-</span>
            </div>
          </div>

          {/* Floating Card */}
          <div className="absolute -left-3 -bottom-5 sm:-left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-[#eef2f5]">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e3f0f7] text-[#2f6fa3]"><Plane size={18} /></span>
            <div>
              <p className="text-sm font-bold">Trip Booked!</p>
              <p className="text-xs text-[#3f5870]">Manali Honeymoon • 4N / 5D</p>
            </div>
          </div>
        </div>
      </div>

      {/* ───────── WHO WE ARE ───────── */}
      <div id="services" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-widest text-[#2f6fa3] uppercase">About Dream Sky Airways</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-[2.6rem]" style={display}>
              A Travel Company Built on Trust, Not Just Tickets
            </h2>
            <p className="mt-5 text-base leading-8 text-[#3f5870]">
              Dream Sky Airways. helps Indian travellers explore India without the stress of juggling 5 different apps. You tell us your dream — Goa beach, Manali snow, Kerala backwaters — we handle flights, stays, sightseeing, and support in one place.
            </p>
          </div>

          {/* Bento Services Grid */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, name, note, tag }) => (
              <article key={name} className="group relative rounded-3xl border border-[#e0ecf2] bg-[#f7fbfd] p-6 transition-all hover:bg-white hover:shadow-[0_20px_40px_-20px_rgba(15,39,66,0.25)] hover:-translate-y-1">
                {tag && <span className="absolute top-4 right-4 rounded-full bg-[#f0a030] px-2.5 py-1 text- font-bold text-white">{tag}</span>}
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f2742] text-white"><Icon size={20} /></span>
                <h3 className="mt-5 text-lg font-semibold leading-snug">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#3f5870]">{note}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#2f6fa3]">Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* ───────── VALUES ───────── */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl" style={display}>
          What Guides How We Plan Your Trip
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, text }, i) => (
            <article key={title} className="rounded-3xl bg-white border border-[#e0ecf2] p-7">
              <div className="flex items-center justify-between">
                <Icon size={26} className="text-[#2f6fa3]" />
                <span className="text-4xl font-bold text-[#eef2f5]">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold" style={display}>{title}</h3>
              <p className="mt-3 text- leading-7 text-[#3f5870]">{text}</p>
            </article>
          ))}
        </div>

        {/* FAQ Intro - SEO */}
        <div className="mt-14 rounded-3xl bg-[#0f2742] p-8 lg:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-semibold" style={display}>Have Questions Before Booking Your Trip?</h3>
            <p className="mt-2 text-white/75 leading-7 max-w-2xl">Price, booking process, cancellation or visa — you will find all answers here. Still confused? Our travel experts are available 24x7 to help you.</p>
          </div>
          <a href="/faqs" className="shrink-0 rounded-full bg-[#f0a030] px-6 py-3 font-semibold text-[#0f2742]">View FAQs →</a>
        </div>
      </div>
    </section>
  );
}