"use client";

import {useEffect, useState} from "react";
import Image from "next/image";
import {ChevronLeft, ChevronRight, Star, MapPin} from "lucide-react";

const SERIF = "'Fraunces', 'Iowan Old Style', Georgia, serif";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  review: string;
  rating?: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Delhi",
    image: "/reviews/review-1.png",
    review:
      "I got the best traveling experience through Dream Sky Airways. Seamless flight bookings and top-notch customer support!",
  },
  {
    id: 2,
    name: "Ravi Verma",
    role: "Mumbai",
    image: "/reviews/review-2.png",
    review:
      "The best flight & hotel booking site I've ever visited. Great pricing transparency and instant ticket confirmations.",
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Bangalore",
    image: "/reviews/review-3.png",
    review:
      "Booked our family staycation through Dream Sky Airways. Exceptional hotel choices and hassle-free cancellation options.",
  },
  {
    id: 4,
    name: "Gurkeerat Singh",
    role: "Goa",
    image: "/reviews/review-4.png",
    review:
      "The package deals section is super helpful and affordable. Highly recommend for any weekend getaway planning!",
  },
  {
    id: 5,
    name: "Vikash Gupta",
    role: "Pune",
    image: "/reviews/review-5.png",
    review:
      "Sleek and modern user experience. Quick search, clear flight schedules, and very responsive customer care.",
  },
];

/**
 * Layout: left = heading + arrows, right = one big quote,
 * below it a row of reviewer chips to jump between reviews.
 * Saare reviews HTML mein hamesha maujood hain (sirf active dikhta hai),
 * to crawler aur screen reader sab padh sakte hain.
 */
export default function CustomersSaying() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () =>
    setCurrent((p) => (p === testimonials.length - 1 ? 0 : p + 1));
  const prev = () =>
    setCurrent((p) => (p === 0 ? testimonials.length - 1 : p - 1));

  // Auto-advance: hover/focus par ruk jata hai, reduced-motion par band
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [paused]);

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-orange-900/30 text-orange-950 transition-colors hover:bg-orange-950 hover:text-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-950";

  return (
    <section
      aria-labelledby="reviews-heading"
      className="mx-auto w-full max-w-[1700px] px-4 py-12 sm:px-8 sm:py-20 lg:px-12 xl:px-16"
    >
      <div
        className="rounded-3xl bg-orange-100 px-6 py-12 text-orange-950 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading + controls */}
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <h2
                id="reviews-heading"
                className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl"
                style={{fontFamily: SERIF}}
              >
                What travellers say after booking flights, hotels and holidays
                with us
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-orange-950/70">
                Real feedback from guests in Delhi, Mumbai, Bangalore, Goa and
                Pune.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3 lg:mt-0">
              <button
                type="button"
                onClick={prev}
                aria-label="Show previous review"
                className={arrow}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Show next review"
                className={arrow}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              <p
                className="ml-2 text-sm tabular-nums text-orange-950/60"
                aria-live="polite"
              >
                {current + 1} / {testimonials.length}
              </p>
            </div>
          </div>

          {/* Right: quote + reviewer chips */}
          <div className="lg:col-span-8">
            {/* Saare quotes ek hi grid cell mein; height barabar rehti hai */}
            <div className="grid">
              {testimonials.map((item, i) => {
                const active = i === current;
                return (
                  <figure
                    key={item.id}
                    aria-hidden={!active}
                    className={`col-start-1 row-start-1 transition-opacity duration-500 motion-reduce:transition-none ${
                      active ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  >
                    <div
                      className="flex gap-1"
                      role="img"
                      aria-label={`${item.rating ?? 5} out of 5 stars`}
                    >
                      {Array.from({length: 5}).map((_, s) => (
                        <Star
                          key={s}
                          size={18}
                          aria-hidden="true"
                          className={
                            s < (item.rating ?? 5)
                              ? "fill-orange-600 text-orange-600"
                              : "text-orange-900/30"
                          }
                        />
                      ))}
                    </div>

                    <blockquote
                      className="mt-6 text-2xl font-medium leading-snug sm:text-4xl"
                      style={{fontFamily: SERIF}}
                    >
                      <p>&ldquo;{item.review}&rdquo;</p>
                    </blockquote>

                    <figcaption className="mt-8 flex items-center gap-4">
                      <Image
                        src={item.image}
                        alt={`${item.name}, traveller from ${item.role}`}
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-full object-cover ring-2 ring-orange-50"
                      />
                      <div>
                        <p className="text-base font-semibold sm:text-lg">
                          {item.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-sm text-orange-950/70">
                          <MapPin size={14} aria-hidden="true" />
                          {item.role}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            {/* Reviewer chips */}
            <ul className="mt-10 flex flex-wrap gap-2 border-t border-orange-900/20 pt-6">
              {testimonials.map((item, i) => {
                const active = i === current;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setCurrent(i)}
                      aria-pressed={active}
                      aria-label={`Show review by ${item.name} from ${item.role}`}
                      className={`flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-950 ${
                        active
                          ? "border-orange-950 bg-orange-950 text-orange-50"
                          : "border-orange-900/25 text-orange-950 hover:border-orange-950"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        width={28}
                        height={28}
                        className="h-7 w-7 rounded-full object-cover"
                      />
                      {item.name.split(" ")[0]}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
