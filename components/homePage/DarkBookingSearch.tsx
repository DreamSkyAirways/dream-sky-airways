"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plane, Hotel, Package, Car } from "lucide-react";
import { IoBusOutline } from "react-icons/io5";

import FlightForm from "@/components/forms/FlightForm";
import HotelForm from "@/components/forms/HotelForm";
import PackageForm from "@/components/forms/PackageForm";
import BusForm from "@/components/forms/BusForm";
import CarForm from "@/components/forms/CabForm";

const serviceTabs = [
  { id: "Flight", label: "Flights", icon: Plane },
  { id: "Hotel", label: "Hotels", icon: Hotel },
  { id: "Package", label: "Packages", icon: Package },
  { id: "Bus", label: "Buses", icon: IoBusOutline },
  { id: "CarRental", label: "Car rental", icon: Car },
] as const;

type ServiceTab = (typeof serviceTabs)[number]["id"];

// Sirf in 3 tabs ka active background alag hoga
const tabColors: Partial<Record<ServiceTab, string>> = {
  Flight: "linear-gradient(135deg, #0284c7, #38bdf8)", // blue
  Hotel: "linear-gradient(135deg, #d97706, #fbbf24)",  // amber
  Bus: "linear-gradient(135deg, #16a34a, #4ade80)",    // green
};

export default function DarkBookingSearch() {
  const [selectedOption, setSelectedOption] = useState<ServiceTab>("Flight");

  return (
    <section
      aria-label="Search and book"
      className="relative z-30 mx-auto mt-4 w-full max-w-[1700px] px-4 sm:-mt-12 sm:px-8 lg:-mt-14 lg:px-12 xl:px-16"
    >
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white text-neutral-900 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.35)]">
        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Booking type"
          className="scrollbar-hide flex items-end gap-1 overflow-x-auto border-b border-neutral-200 bg-neutral-50 px-2 pt-2 sm:px-4"
        >
          {serviceTabs.map(({ id, label, icon: Icon }) => {
            const isActive = selectedOption === id;
            const activeBg = tabColors[id];
            const hasColor = isActive && !!activeBg;

            return (
              <button
                key={id}
                id={`tab-${id}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`panel-${id}`}
                onClick={() => setSelectedOption(id)}
                style={hasColor ? { backgroundImage: activeBg } : undefined}
                className={`relative flex shrink-0 items-center gap-2 rounded-t-xl px-4 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-900 sm:px-6 ${
                  hasColor
                    ? "text-white shadow-md"
                    : isActive
                    ? "text-neutral-900"
                    : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>{label}</span>
                {/* Underline sirf un tabs ke liye jinka color set nahi hai */}
                {isActive && !activeBg && (
                  <motion.span
                    layoutId="booking-tab-underline"
                    className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-neutral-900"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Form (background same rahega) */}
        <div
          role="tabpanel"
          id={`panel-${selectedOption}`}
          aria-labelledby={`tab-${selectedOption}`}
          className="p-4 sm:p-6 lg:p-8"
        >
          {selectedOption === "Flight" && <FlightForm isDark={false} />}
          {selectedOption === "Hotel" && <HotelForm isDark={false} />}
          {selectedOption === "Package" && <PackageForm isDark={false} />}
          {selectedOption === "Bus" && <BusForm isDark={false} />}
          {selectedOption === "CarRental" && <CarForm isDark={false} />}
        </div>
      </div>
    </section>
  );
}