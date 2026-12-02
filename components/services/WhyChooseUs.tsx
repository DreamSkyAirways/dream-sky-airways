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
      { threshold: 0.2 }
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
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#e5ece8] bg-white p-6 transition-all duration-300 hover:border-[#0a7a6c]/35 hover:shadow-[0_16px_40px_rgba(22,56,50,0.09)] sm:p-7"
    >
      {/* Top accent bar */}
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#0a7a6c] to-[#e88b42] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Icon + Number row */}
      <div className="mb-5 flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef6f2] text-[#0a7a6c] transition-all duration-300 group-hover:bg-[#0a7a6c] group-hover:text-white">
          <Icon size={20} strokeWidth={1.9} />
        </div>

        <div className="text-right">
          <div className="flex items-baseline justify-end gap-0.5">
            <span className="text-3xl font-bold tracking-tight text-[#163832] sm:text-[2.1rem]">ĀĀĀĀĀĀĀĀ
              {formattedValue}
            </span>
            <span className="text-base font-semibold text-[#e88b42] sm:text-lg">
              {item.suffix}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div>
        <h3 className="text-sm font-bold text-[#163832]">{item.label}</h3>
        <p className="mt-1.5 text-[13px] leading-5 text-[#5c6f67]">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function Statics() {
  return (
    <section className="relative overflow-hidden bg-[#f7faf8] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
      {/* Soft background shapes */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#0a7a6c]/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#e88b42]/[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d6e8df] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0a7a6c] shadow-sm">
            <Sparkles size={12} className="text-[#e88b42]" />
            Trusted by Travellers
          </div>

          <h2 className="text-[1.85rem] font-bold leading-tight tracking-tight text-[#163832] sm:text-4xl">
            Why 50K+ Travellers
            <span className="mt-1 block text-[#0a7a6c]">
              Choose Dream Sky Airways
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-md text-[15px] leading-7 text-[#5c6f67]">
            Holiday packages, honeymoon trips and family vacations planned with
            verified stays, cabs and best prices across India.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS_DATA.map((item) => (
            <StatCard key={item.id} item={item} />
          ))}
        </div>

        {/* Bottom strip */}
        <div className="mt-10 flex items-center justify-center gap-3 rounded-2xl border border-[#e5ece8] bg-white px-5 py-4 shadow-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef6f2] text-[#0a7a6c]">
            <TrendingUp size={16} />
          </div>
          <p className="text-[13px] leading-5 text-[#5c6f67]">
            Your next holiday package could be the beginning of another
            wonderful travel story.
          </p>
        </div>
      </div>
    </section>
  );
}