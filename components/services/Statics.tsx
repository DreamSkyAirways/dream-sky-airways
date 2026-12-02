"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Users,
  MapPin,
  Ticket,
  Star,
  TrendingUp,
  Sparkles,
} from "lucide-react";

interface StatItem {
  id: string;
  targetNumber: number;
  suffix: string;
  decimals: number;
  label: string;
  description: string;
  icon: React.ElementType;
}

const STATS_DATA: StatItem[] = [
  {
    id: "travelers",
    targetNumber: 50,
    suffix: "K+",
    decimals: 0,
    label: "Happy Travellers",
    description: "Holiday packages & tours booked with Dream Sky Airways",
    icon: Users,
  },
  {
    id: "destinations",
    targetNumber: 120,
    suffix: "+",
    decimals: 0,
    label: "Destinations in India",
    description: "Manali, Kashmir, Goa, Kerala, Rajasthan & more",
    icon: MapPin,
  },
  {
    id: "bookings",
    targetNumber: 25,
    suffix: "K+",
    decimals: 0,
    label: "Tour Bookings",
    description: "Honeymoon, family & group tour packages booked",
    icon: Ticket,
  },
  {
    id: "rating",
    targetNumber: 4.8,
    suffix: "/5",
    decimals: 1,
    label: "Customer Rating",
    description: "Rated by travellers for best price & support",
    icon: Star,
  },
];

function useCountUp(target: number, active: boolean, duration = 1600) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frameId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Number((target * easedProgress).toFixed(2)));
      if (progress < 1) frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [target, active, duration]);

  return count;
}

function StatCard({ item }: { item: StatItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = cardRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const count = useCountUp(item.targetNumber, isVisible);
  const Icon = item.icon;

  const formattedValue =
    item.decimals > 0
      ? count.toFixed(item.decimals)
      : Math.floor(count).toString();

  return (
    <div
      ref={cardRef}
      className="group relative overflow-hidden rounded-2xl border border-[#e4ebe6] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0a7a6c]/30 hover:shadow-[0_12px_32px_rgba(22,56,50,0.08)] sm:p-7"
    >
      {/* Soft corner glow */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#0a7a6c]/[0.04] transition-transform duration-500 group-hover:scale-150" />

      <div className="relative">
        {/* Icon */}
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef6f2] text-[#0a7a6c] transition-all duration-300 group-hover:bg-[#0a7a6c] group-hover:text-white">
          <Icon size={22} strokeWidth={1.9} />
        </div>

        {/* Number */}
        <div className="mb-3 flex items-baseline gap-0.5">
          <span className="text-3xl font-bold tracking-tight text-[#163832] transition-colors duration-300 group-hover:text-[#0a7a6c] sm:text-4xl">
            {formattedValue}
          </span>
          <span className="text-lg font-semibold text-[#e88b42] sm:text-xl">
            {item.suffix}
          </span>
        </div>

        {/* Label */}
        <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#163832]">
          {item.label}
        </h3>

        {/* Description */}
        <p className="mt-2 text-[13px] leading-5 text-[#5c6f67]">
          {item.description}
        </p>

        {/* Accent line */}
        <div className="mt-5 h-[3px] w-8 rounded-full bg-[#e88b42] transition-all duration-300 group-hover:w-14" />
      </div>
    </div>
  );
}

export default function Statics() {
  return (
    <section className="relative overflow-hidden border-y border-[#e6eee9] bg-[#f7faf8] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
      {/* Background blobs */}
      <div className="pointer-events-none absolute -left-28 top-16 h-64 w-64 rounded-full bg-[#0a7a6c]/[0.05] blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-8 h-64 w-64 rounded-full bg-[#e88b42]/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6e8df] bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a7a6c] shadow-sm backdrop-blur-sm">
            <Sparkles size={13} className="text-[#e88b42]" />
            Trusted Tour & Travel Services
          </div>

          <h2 className="text-[1.75rem] font-bold leading-[1.2] tracking-tight text-[#163832] sm:text-4xl lg:text-[2.5rem]">
            Why 50K+ Travellers Choose
            <span className="mt-1.5 block text-[#0a7a6c]">
              Dream Sky Airways
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-7 text-[#5c6f67]">
            From Manali to Kashmir, Goa to Kerala — we plan holiday packages,
            honeymoon trips & family vacations with verified hotels, cabs and
            the best prices.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {STATS_DATA.map((item) => (
            <StatCard key={item.id} item={item} />
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 flex items-center justify-center gap-3 text-center">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef6f2] text-[#0a7a6c]">
            <TrendingUp size={16} />
          </div>
          <p className="max-w-md text-[13px] leading-5 text-[#5c6f67]">
            Your next holiday package could be the beginning of another
            wonderful travel story.
          </p>
        </div>
      </div>
    </section>
  );
}