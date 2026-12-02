"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  MapPin,
  Plane,
  Star,
} from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function HeroOne() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const content = contentRef.current;
    if (!section || !heading || !content) return;

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        gsap.set([heading, content], { clearProps: "all" });
        return;
      }
      gsap.fromTo(
        heading,
        { opacity: 0, y: 45 },
        {
          opacity: 1, y: 0, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 85%", once: true },
        }
      );
      gsap.fromTo(
        content.children,
        { opacity: 0, y: 22 },
        {
          opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: "power2.out",
          scrollTrigger: { trigger: content, start: "top 88%", once: true },
        }
      );
    }, section);
    return () => ctx.revert();
  }, [reduceMotion]);

  const scrollToServices = () => {
    document.getElementById("travel-services")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
     className="relative isolate flex min-h-screen w-full items-center overflow-hidden px-5 pb-12 pt-16 sm:px-8 lg:px-12"
    >
      {/* IMAGE BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <img  
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2000&q=85"
          alt="Holiday packages in India - Scenic lake and mountains tour with Dream Sky Airways"
          className="h-full w-full object-cover"
        />
        {/* DARK OVERLAY - taaki text dikhe */}
        <div className="absolute inset-0 bg-slate-750 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-500/10 via-slate-500/20 to-transparent" />
      </div>

      {/* CONTENT - CENTER */}
      <div className="mx-auto w-full max-w-5xl text-center">
        <h1
          ref={headingRef}
          className="text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Tour & Travel
          <br />
          <span className="text-sky-400">Services in India</span>
          <br />
          <span className="text-3xl font-bold text-orange-400 sm:text-4xl lg:text-5xl">
            Holiday Packages, Honeymoon & Family Trips
          </span>
        </h1>

        <div ref={contentRef} className="mx-auto mt-2 max-w-2xl">
          <p className="text-base leading-8 text-slate-200 sm:text-lg">
            Book <strong className="font-semibold text-white">holiday packages in India</strong> with Dream Sky Airways.
            Domestic tours, honeymoon packages, family vacations, hotel booking,
            cab transfers, flight booking aur visa assistance — sab ek jagah,
            best price me.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <Star size={15} className="text-yellow-400" /> 4.9 Rating
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <BadgeCheck size={15} className="text-green-400" /> 1000+ Happy Travellers
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <MapPin size={15} className="text-sky-400" /> Manali • Kashmir • Goa • Kerala
            </span>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/packages"
              className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-4 text-base font-bold text-white shadow-lg transition hover:bg-orange-600"
            >
              Explore Holiday Packages
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur transition hover:bg-white hover:text-slate-950"
            >
              Plan My Trip
            </Link>
          </div>

          <p className="mt-5 text-sm text-slate-300">
            Manali, Kashmir, Goa, Rajasthan ya Kerala — kahi bhi jana ho, 2 minute me enquiry karein.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToServices}
        className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-white/70 hover:text-white"
      >
        <span className="text-xs font-bold uppercase tracking-widest">Explore More</span>
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={17} />
        </motion.span>
      </button>
    </section>
  );
}