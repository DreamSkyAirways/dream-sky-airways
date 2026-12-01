"use client";

import React, {useCallback, useEffect, useRef, useState} from "react";
import Link from "next/link";
import {motion, useInView, useMotionValue, useSpring} from "framer-motion";
import {
  Compass,
  Target,
  ShieldCheck,
  MapPin,
  Globe2,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import Particles from "react-tsparticles";
import {loadSlim} from "tsparticles-slim";
import type {Engine} from "tsparticles-engine";

const SITE_URL = "https://www.dreamskyairways.com";

const TRAVEL_IMAGE =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85";

/**
 * SEO notes
 * - Page par ek hi h1 hai; sections h2, cards h3.
 * - Company ka naam, kab shuru hui aur kya services deti hai, ye sab
 *   plain text mein hai (animation se content DOM se hata nahi).
 * - JSON-LD: Organization + AboutPage + FAQPage.
 * - Sirf wahi baat rakho jo sach ho (year, services).
 */
const values = [
  {
    icon: Compass,
    number: "01",
    title: "Why we exist",
    text: "Planning a trip usually means juggling flights, hotels and visas on different sites. We bring them together so one team handles the whole booking.",
  },
  {
    icon: Target,
    number: "02",
    title: "Where we are headed",
    text: "We want to be the travel company people return to for every trip, whether it is a short break within India or a longer journey abroad.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "How we work",
    text: "You get clear communication, itineraries shaped around your budget, and a team you can reach while you plan and while you travel.",
  },
];

const services = [
  {
    label: "Domestic and international holiday packages",
    href: "/packages",
  },
  {
    label: "Flight booking assistance",
    href: "/flights",
  },
  {
    label: "Hotel stays across India and abroad",
    href: "/hotels",
  },
  {
    label: "Custom itineraries built around your dates and budget",
    href: "/custom-itineraries",
  },
  {
    label: "Visa assistance and travel support",
    href: "/visa-assistance",
  },
];

const faqs = [
  {
    question: "What is Dream Sky Airways?",
    answer:
      "Dream Sky Airways. is a travel company that arranges holiday packages, flight bookings, hotel stays and visa assistance for travellers in India and abroad.",
  },
  {
    question: "When was Dream Sky Airways established?",
    answer: "The company was established in 2018.",
  },
  {
    question: "Which services does Dream Sky Airways offer?",
    answer:
      "Domestic and international holiday packages, flight and hotel booking assistance, customized itineraries, and visa assistance with travel support.",
  },
];
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Dream Sky Airways Pvt. Ltd.",
      alternateName: "Dream Sky Airways",
      url: SITE_URL,
      foundingDate: "2023",
      description:
        "Travel company offering holiday packages, flight bookings, hotel stays and visa assistance across India and worldwide.",
    },
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#webpage`,
      url: `${SITE_URL}/about`,
      name: "About Dream Sky Airways",
      about: {"@id": `${SITE_URL}/#organization`},
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {"@type": "Answer", text: f.answer},
      })),
    },
  ],
};

/* ================= CUSTOM CURSOR ================= */
function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const springX = useSpring(x, {stiffness: 400, damping: 35, mass: 0.6});
  const springY = useSpring(y, {stiffness: 400, damping: 35, mass: 0.6});

  useEffect(() => {
    // Mobile / touch device par cursor mat dikhao
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setIsVisible(true);
      const target = (e.target as HTMLElement).closest(
        "a, button, [data-cursor]",
      );
      setIsHovering(!!target);
    };
    const leave = () => setIsVisible(false);

    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  return (
    <>
      {/* Chota Orange Dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2 w-2 rounded-full bg-[#e88b42] md:block"
        style={{x, y, translateX: "-50%", translateY: "-50%"}}
        animate={{opacity: isVisible ? 1 : 0}}
      />
      {/* Bada Green Glow Ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden rounded-full border border-[#087e70]/40 bg-[#087e70]/10 backdrop-blur- md:block"
        style={{x: springX, y: springY, translateX: "-50%", translateY: "-50%"}}
        animate={{
          width: isHovering ? 68 : 36,
          height: isHovering ? 68 : 36,
          opacity: isVisible ? 1 : 0,
          backgroundColor: isHovering
            ? "rgba(232,139,66,0.12)"
            : "rgba(8,126,112,0.10)",
        }}
        transition={{type: "spring", stiffness: 300, damping: 25}}
      />
    </>
  );
}

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {once: true, margin: "-80px"});
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <>
      <CustomCursor />

      <section
        id="about"
        ref={ref}
        aria-labelledby="about-heading"
        className="relative overflow-hidden bg-[#f8faf7] py-20 sm:py-24 lg:py-8 "
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
        />

        {/* ============ NEW BACKGROUND - LIBRARY LAYER ============ */}

        {/* 1. tsparticles - Flight Route jaisa connected dots */}
        {isMounted && (
          <Particles
            id="about-particles"
            init={particlesInit}
            className="absolute inset-0"
            options={{
              fullScreen: {enable: false},
              background: {color: {value: "transparent"}},
              fpsLimit: 60,
              interactivity: {
                events: {
                  onHover: {enable: true, mode: "grab"},
                  resize: true,
                },
                modes: {
                  grab: {distance: 140, links: {opacity: 0.35}},
                },
              },
              particles: {
                color: {value: ["#087e70", "#e88b42", "#173b35"]},
                links: {
                  color: "#087e70",
                  distance: 150,
                  enable: true,
                  opacity: 0.14,
                  width: 1,
                },
                move: {
                  enable: true,
                  speed: 0.55,
                  direction: "none",
                  outModes: {default: "bounce"},
                },
                number: {
                  value: 55,
                  density: {enable: true, area: 800},
                },
                opacity: {value: 0.45},
                shape: {type: "circle"},
                size: {value: {min: 1, max: 3.5}},
              },
              detectRetina: true,
            }}
          />
        )}

        {/* 2. Animated Aurora Blobs - Ab static nahi, move karenge */}
        <motion.div
          animate={{x: [0, 45, 0], y: [0, -30, 0], scale: [1, 1.08, 1]}}
          transition={{duration: 12, repeat: Infinity, ease: "easeInOut"}}
          className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#dcefe9] opacity-70 blur-3xl"
        />
        <motion.div
          animate={{x: [0, -35, 0], y: [0, 30, 0], scale: [1, 1.1, 1]}}
          transition={{duration: 14, repeat: Infinity, ease: "easeInOut"}}
          className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#ffedda] opacity-60 blur-3xl"
        />

        {/* 3. Center Glow + Grid Pattern */}
        <div className="pointer-events-none absolute left-1/2 top-0 h- w- -translate-x-1/2 rounded-full bg-[#087e70]/[0.07] blur-3xl " />
        <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,#173b35_1px,transparent_1px),linear-gradient(to_bottom,#173b35_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />

        {/* ============ CONTENT - TUMHARA ORIGINAL ============ */}
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Page heading (h1) */}
          <motion.header
            initial={{opacity: 0, y: 28}}
            animate={isInView ? {opacity: 1, y: 0} : {}}
            transition={{duration: 0.65}}
            className="mb-14 max-w-5xl lg:mb-20"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6e8df] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#087e70] shadow-sm">
              <Globe2 size={15} aria-hidden="true" />
              Company profile
            </p>

            <h1
              id="about-heading"
              className="text-4xl font-bold leading-tight tracking-tight text-[#173b35] sm:text-5xl lg:text-6xl"
            >
              About Dream Sky Airways:
              <span className="mt-2 block text-[#e88b42]">
                flights, hotels and holiday packages in one booking
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#64736d] sm:text-lg">
              Dream Sky Airways is a travel company that books holiday packages,
              flights, hotels and visa support for travellers in India and
              abroad. Tell us your dates and budget, and we plan the rest.
            </p>
          </motion.header>

          {/* Image + who we are */}
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            {/* LEFT - IMAGE SECTION */}
            <motion.div
              initial={{opacity: 0, x: -30}}
              animate={isInView ? {opacity: 1, x: 0} : {}}
              transition={{duration: 0.75, delay: 0.1}}
              className="relative"
            >
              <figure className="group relative overflow-hidden rounded- bg-[#dce9e3] shadow-2xl shadow-[#173b35]/20">
                <img
                  src={TRAVEL_IMAGE}
                  alt="Best Travel Agency in India - Dream Sky Airways holiday packages for Goa, Manali, Dubai and international tours"
                  width={1400}
                  height={933}
                  loading="lazy"
                  decoding="async"
                  className="h- w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h- lg:h-"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102e2b]/80 via-[#102e2b]/10 to-transparent" />

                <figcaption className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text- font-medium text-white backdrop-blur-md">
                    <MapPin
                      size={16}
                      className="text-[#ffc18c]"
                      aria-hidden="true"
                    />
                    Trips across India and abroad
                  </span>
                  <span className="block max-w-md text- font-bold leading-[1.2] text-white sm:text-">
                    Beaches, hill stations and city breaks, planned for you
                  </span>
                </figcaption>
              </figure>

              {/* Floating Trust Card */}
              <motion.div
                initial={{opacity: 0, y: 16, scale: 0.96}}
                animate={isInView ? {opacity: 1, y: 0, scale: 1} : {}}
                transition={{duration: 0.5, delay: 0.35}}
                className="absolute -bottom-6 left-5 flex items-center gap-5 rounded-2xl border border-[#e5eee8] bg-white/95 p-5 shadow-xl backdrop-blur sm:left-8 sm:p-6"
              >
                <div>
                  <p className="text- font-bold uppercase tracking-[0.14em] text-[#829087]">
                    Trusted Since
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#087e70]">
                    2018
                  </p>
                </div>
                <div className="h-10 w-px bg-gray-200" />
                <div>
                  <p className="text-3xl font-extrabold tracking-tight text-[#173b35]">
                    5000+
                  </p>
                  <p className="text- font-bold uppercase tracking-[0.14em] text-[#829087]">
                    Happy Travellers
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT - CONTENT SECTION */}
            <motion.div
              initial={{opacity: 0, x: 30}}
              animate={isInView ? {opacity: 1, x: 0} : {}}
              transition={{duration: 0.75, delay: 0.15}}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e6f4f0] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#087e70]">
                ✦ About Dream Sky Airways
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-[#173b35] sm:text-">
                Best Travel Agency in India for Domestic & International Holiday
                Packages
              </h2>

              <p className="mt-5 text-base leading-8 text-[#64736d]">
                <strong className="font-semibold text-[#173b35]">
                  Dream Sky Airways
                </strong>{" "}
                - 2018 se India ki trusted travel company. Humara ek hi goal
                hai: aapko flight booking, hotel booking, tour packages aur visa
                assistance ek hi jagah par mil jaye, bina 5 alag websites
                compare kiye.
              </p>

              <p className="mt-3 text-base leading-8 text-[#64736d]">
                Chahe Goa me weekend trip ho, Manali me honeymoon package ho, ya
                Dubai, Thailand, Bali ka international tour - hum aapke budget,
                dates aur interests ke hisaab se complete customized trip plan
                karte hain.
              </p>

              <h3 className="mt-8 text-lg font-bold text-[#173b35]">
                Our Travel Services - Flights, Hotels, Tour Packages & Visa
              </h3>

              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {services.map((s) => (
                  <li
                    key={s.label}
                    className="flex items-start gap-3 rounded-xl border border-[#eef3f0] bg-[#f8fbf9] p-3.5 transition hover:border-[#087e70]/30 hover:bg-white hover:shadow-md"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#087e70]"
                      aria-hidden="true"
                    />
                    {s.href ? (
                      <Link
                        href={s.href}
                        className="text- font-medium leading-6 text-[#435d54] hover:text-[#087e70] hover:underline underline-offset-4"
                      >
                        {s.label}
                      </Link>
                    ) : (
                      <span className="text- font-medium leading-6 text-[#435d54]">
                        {s.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#087e70] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#087e70]/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#066357]"
                >
                  View Holiday Packages
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="text-sm font-semibold text-[#173b35] underline underline-offset-4 decoration-[#087e70] decoration-2 hover:text-[#087e70]"
                >
                  Get Free Trip Quote →
                </Link>
              </div>

              <p className="mt-4 flex items-center gap-2 text-xs text-[#829087]">
                <span className="text-[#087e70]">★★★★★</span> 4.9 Rated • 100%
                Customized Plans • Best Price Guarantee
              </p>
            </motion.div>
          </div>

          {/* Mission / vision / approach */}
          <div className="relative mt-24 overflow-hidden rounded-[2.5rem] bg-[#0f2e2b] px-6 py-14 sm:px-10 sm:py-16 lg:mt-32 lg:px-14">
            {/* Background Decorative Blobs */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#087e70]/30 blur-" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#e9a15d]/20 blur-" />

            <div className="relative">
              <motion.div
                initial={{opacity: 0, y: 20}}
                animate={isInView ? {opacity: 1, y: 0} : {}}
                transition={{duration: 0.6, delay: 0.2}}
                className="mb-10 max-w-3xl"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#ffc18c] backdrop-blur">
                  ✦ Why Choose Us
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-">
                  Why Choose Dream Sky Airways for Your Next Holiday Trip?
                </h2>
                <p className="mt-4 text-base leading-7 text-white/70">
                  Since 2018, India's trusted choice for affordable domestic tour packages — Goa, Manali, Kashmir & more, fully customized for you.
                </p>
              </motion.div>
              <div className="grid gap-5 md:grid-cols-3">
                {values.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.article
                      key={item.title}
                      initial={{opacity: 0, y: 24}}
                      animate={isInView ? {opacity: 1, y: 0} : {}}
                      transition={{duration: 0.55, delay: 0.25 + index * 0.12}}
                      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-8"
                    >
                      {/* Top Color Line */}
                      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#087e70] to-[#e9a15d]" />

                      <div className="flex items-center justify-between">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f4ed] text-[#087e70] transition duration-300 group-hover:bg-[#087e70] group-hover:text-white group-hover:rotate-6 group-hover:scale-105">
                          <Icon size={26} aria-hidden="true" />
                        </div>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f2f7f4] text-sm font-extrabold text-[#087e70]">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-bold leading-snug text-[#173b35]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text- leading-7 text-[#5d6c65]">
                        {item.text}
                      </p>

                      <div className="mt-6 flex items-center gap-2">
                        <div className="h-1 w-12 rounded-full bg-[#e9a15d] transition-all duration-300 group-hover:w-20 group-hover:bg-[#087e70]" />
                        <span className="text-xs font-bold uppercase tracking-widest text-[#b1c4b8] group-hover:text-[#087e70]">
                          Learn More →
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Bottom Trust Bar */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-center">
                <p className="text-sm font-semibold text-white/80">
                  ⭐ 4.9/5 Google Rating
                </p>
                <p className="hidden h-4 w-px bg-white/20 sm:block" />
                <p className="text-sm font-semibold text-white/80">
                  1000+ Happy Travellers
                </p>
                <p className="hidden h-4 w-px bg-white/20 sm:block" />
                <p className="text-sm font-semibold text-white/80">
                  Best Price Guarantee
                </p>
                <p className="hidden h-4 w-px bg-white/20 sm:block" />
                <p className="text-sm font-semibold text-white/80">
                  24x7 Travel Support
                </p>
              </div>
            </div>
          </div>

          {/* FAQ (AI search aur "People also ask" ke liye) */}
          <div className="mt-24 lg:mt-32">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              {/* LEFT - STICKY HEADING */}
              <div className="lg:sticky lg:top-24 lg:self-start">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#e6f4f0] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#087e70]">
                  ❓ Frequently Asked Questions
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-[#173b35] sm:text-">
                  Quick Answers About Dream Sky Airways - Tour Packages, Flights
                  & Visa
                </h2>
                <p className="mt-4 text-base leading-7 text-[#64736d]">
                 FAQs about trip booking, price, cancellation & visa assistance. Get answers before you book. Dream Sky Airways support available 24x7.
                </p>

                {/* Help Card */}
                <div className="mt-8 rounded-3xl bg-[#173b35] p-6 text-white shadow-xl">
                  <p className="text-lg font-bold">Still have questions?</p>
                  <p className="mt-1.5 text-sm leading-6 text-white/70">
                    Humare travel expert se free me baat karo aur apna
                    customized trip plan banwao.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="tel:+917291000329"
                      className="rounded-full bg-[#087e70] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066357]"
                    >
                      📞 Call Now
                    </a>
                    <a
                      href="/contact"
                      className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#173b35] transition hover:bg-[#ffc18c]"
                    >
                      Get Free Quote →
                    </a>
                  </div>
                </div>
              </div>

              {/* RIGHT - FAQ ACCORDION */}
              <div>
                <dl className="space-y-4">
                  {faqs.map((f, index) => (
                    <details
                      key={f.question}
                      open={index === 0}
                      className="group overflow-hidden rounded-2xl border border-[#e4ece5] bg-white shadow-sm transition hover:border-[#087e70]/40 hover:shadow-md open:border-[#087e70]/40 open:shadow-md"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                        <dt className="flex items-start gap-3 text-base font-bold leading-6 text-[#173b35] sm:text-">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e6f4f0] text-xs font-extrabold text-[#087e70]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {f.question}
                        </dt>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f2f7f4] text-lg font-bold text-[#087e70] transition group-open:rotate-45 group-open:bg-[#087e70] group-open:text-white">
                          +
                        </span>
                      </summary>
                      <dd className="px-6 pb-6 pl- text- leading-7 text-[#5d6c65] sm:pl-">
                        {f.answer}
                      </dd>
                    </details>
                  ))}
                </dl>

                <p className="mt-6 text-center text-xs text-[#829087]">
                  ⭐ 4.9 Rated • 1000+ Happy Travellers • Best Price Guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
