"use client";

import React from "react";
import { Plane, Headphones, ShieldCheck, Clock } from "lucide-react";

const SERIF = "'Fraunces', 'Iowan Old Style', Georgia, serif";

/**
 * SEO notes
 * - h2 mein "flights, hotels and holiday packages" keywords hain.
 * - Har feature ka title specific hai (generic "24/7 support" nahi).
 * - Sirf wahi claims rakho jo aapke business mein sach hon
 *   (support timing, refund, price policy).
 */
const features = [
  {
    icon: Headphones,
    title: "Help from a real person",
    text: "Stuck with a missed connection or a hotel mix-up? Call or chat with our team and get it sorted without waiting on hold.",
  },
  {
    icon: Plane,
    title: "Trips planned around your budget",
    text: "Tell us how many days and how much you want to spend, and pick from packages that already fit.",
  },
  {
    icon: ShieldCheck,
    title: "The price you see is the price you pay",
    text: "Taxes and fees are added before you reach payment, so there are no surprises on the last screen.",
  },
  {
    icon: Clock,
    title: "Tickets in your inbox in minutes",
    text: "Pay once and receive your confirmation by email and SMS, ready to show at the airport or hotel desk.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="mx-auto w-full max-w-[1700px] px-4 py-12 sm:px-8 sm:py-20 lg:px-12 xl:px-16"
    >
      <div className="rounded-3xl bg-teal-900 px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="why-choose-us-heading"
              className="text-3xl font-medium leading-tight tracking-tight sm:text-5xl"
              style={{ fontFamily: SERIF }}
            >
              One place for flights, hotels and holiday packages
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-teal-50/80">
              Whether it is a weekend in Goa or a family trip to Dubai, plan
              and pay for the whole journey in a single booking, and know who
              to call if plans change.
            </p>
          </div>

          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-amber-300/40 pt-5">
                <Icon className="h-6 w-6 text-amber-300" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold sm:text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-teal-50/75 sm:text-base">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}