"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  Star,
  BadgeCheck,
  Plane,
  Phone,
} from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Goa Beach Trip",
    subtitle: "Sun, Sand & Sea",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    price: "From ₹9,999/-",
    days: "3N / 4D",
    rating: "4.9",
    tag: "BESTSELLER",
    desc: "Goa ki golden beaches, water sports aur nightlife — couple aur family dono ke liye perfect beach holiday.",
  },
  {
    id: 2,
    title: "Manali Honeymoon",
    subtitle: "Snow & Romance",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    price: "From ₹12,999/-",
    days: "4N / 5D",
    rating: "4.9",
    tag: "HONEYMOON",
    desc: "Snow wali vadiyan, Solang Valley aur cozy stays — Manali honeymoon ko hum extra special bana dete hain.",
  },
  {
    id: 3,
    title: "Kashmir Family Tour",
    subtitle: "Heaven On Earth",
    image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
    price: "From ₹15,999/-",
    days: "5N / 6D",
    rating: "5.0",
    tag: "FAMILY FAVOURITE",
    desc: "Dal Lake shikara ride, Gulmarg snow aur Pahalgam ki beauty — family ke saath yaadgar Kashmir trip.",
  },
  {
    id: 4,
    title: "Kerala Holiday",
    subtitle: "God's Own Country",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    price: "From ₹14,999/-",
    days: "4N / 5D",
    rating: "4.8",
    tag: "NATURE",
    desc: "Backwaters, houseboat, tea gardens aur Ayurveda — Kerala me relax karne wala perfect holiday.",
  },
];

const SliderAbout = () => {
  const [current, setCurrent] = useState(0);
  const [isAuto, setIsAuto] = useState(true);

  // Auto Slide
  useEffect(() => {
    if (!isAuto) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isAuto]);

  const next = () => {
    setIsAuto(false);
    setCurrent((prev) => (prev + 1) % slides.length);
  };
  const prev = () => {
    setIsAuto(false);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[current];

  return (
    <section className="relative overflow-hidden bg-[#EEF5F9] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#2F6FA3]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#F0A030]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* ─── LEFT : SLIDER ─── */}
          <div
            className="relative"
            onMouseEnter={() => setIsAuto(false)}
            onMouseLeave={() => setIsAuto(true)}
          >
            <div className="relative aspect-[4/3.4] overflow-hidden rounded- shadow-[0_30px_60px_-20px_rgba(15,39,66,0.35)] sm:aspect-[4/3.2]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                >
                  <img
                    src={slide.image}
                    alt={`${slide.title} - Best Domestic Tour Packages in India - Dream Sky Airways`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2742]/85 via-[#0F2742]/10 to-transparent" />

                  {/* Top badges */}
                  <div className="absolute left-5 top-5 flex gap-2">
                    <span className="rounded-full bg-[#F0A030] px-3 py-1.5 text- font-bold tracking-wider text-white">
                      {slide.tag}
                    </span>
                    <span className="rounded-full bg-white/95 px-3 py-1.5 text- font-bold text-[#0F2742]">
                      {slide.days}
                    </span>
                  </div>

                  {/* Bottom info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                    <p className="flex items-center gap-1.5 text- font-semibold text-[#F0A030]">
                      <MapPin size={14} /> {slide.subtitle}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                      {slide.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-white/85">
                      {slide.desc}
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#0F2742]">
                        {slide.price}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-2 text-sm font-bold text-white backdrop-blur">
                        <Star size={14} className="fill-[#F0A030] text-[#F0A030]" /> {slide.rating}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Arrows */}
            <div className="absolute -bottom-5 right-6 flex gap-2">
              <button
                onClick={prev}
                aria-label="Previous slide"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0F2742] shadow-lg ring-1 ring-[#D5E4EC] transition hover:bg-[#0F2742] hover:text-white"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={next}
                aria-label="Next slide"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F0A030] text-white shadow-lg transition hover:bg-[#0F2742]"
              >
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Dots */}
            <div className="absolute -bottom-4 left-6 flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setIsAuto(false); setCurrent(i); }}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? "w-8 bg-[#0F2742]" : "w-2.5 bg-[#0F2742]/25 hover:bg-[#0F2742]/50"
                  }`}
                />
              ))}
            </div>

            {/* Floating mini card */}
            <div className="absolute -right-3 -top-5 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl ring-1 ring-[#D5E4EC] sm:flex lg:-right-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF5F9] text-[#2F6FA3]">
                <Plane size={18} />
              </span>
              <div>
                <p className="text- font-bold text-[#0F2742]">Trip Booked!</p>
                <p className="text- text-[#3F5870]">10,000+ Happy Travellers</p>
              </div>
            </div>
          </div>

          {/* ─── RIGHT : ABOUT CONTENT ─── */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D5E4EC] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2F6FA3] shadow-sm">
              <BadgeCheck size={15} /> About Dream Sky Airways • Since 2018
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0F2742] sm:text-4xl lg:text-[2.9rem]">
              Best Domestic Tour Packages in India,{" "}
              <span className="italic text-[#2F6FA3]">Made Just For You.</span>
            </h2>

            <p className="mt-5 text- leading-8 text-[#3F5870]">
              Since 2018, we have been winning the trust of travellers across India. Whether it is a beach trip to Goa, a honeymoon package to Manali, or a family vacation in Kashmir — we make every domestic trip <strong className="text-[#0F2742]">affordable, safe, and fully customized</strong> for you.
            </p>

            <p className="mt-3 text- leading-8 text-[#3F5870]">
              Flights, hotels, sightseeing aur support — sab kuch ek hi booking me. Tum bas sapna dekho, planning hum karenge.
            </p>

            {/* Stats */}
            <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-white p-4 text-center ring-1 ring-[#D5E4EC]">
                <p className="text-xl font-extrabold text-[#0F2742] sm:text-2xl">7+ Years</p>
                <p className="mt-0.5 text- font-medium text-[#3F5870] sm:text-xs">Experience</p>
              </div>
              <div className="rounded-2xl bg-white p-4 text-center ring-1 ring-[#D5E4EC]">
                <p className="text-xl font-extrabold text-[#0F2742] sm:text-2xl">10K+</p>
                <p className="mt-0.5 text- font-medium text-[#3F5870] sm:text-xs">Travellers</p>
              </div>
              <div className="rounded-2xl bg-[#0F2742] p-4 text-center">
                <p className="flex items-center justify-center gap-1 text-xl font-extrabold text-white sm:text-2xl">4.9 <Star size={16} className="fill-[#F0A030] text-[#F0A030]" /></p>
                <p className="mt-0.5 text- font-medium text-white/70 sm:text-xs">Rating</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/packages" className="inline-flex items-center gap-2 rounded-full bg-[#0F2742] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#2F6FA3]">
                Explore Packages <ArrowRight size={17} />
              </a>
              <a href="tel:+917291000329" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0F2742] ring-1 ring-[#D5E4EC] hover:ring-[#0F2742]">
                <Phone size={16} className="text-[#F0A030]" /> +91 72910 00329
              </a>
            </div>

            <p className="mt-5 text- text-[#3F5870]">
              <span className="font-bold text-[#0F2742]">24x7 Support:</span> Price, booking, cancellation ya visa — sab jawab yahan milenge.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SliderAbout;