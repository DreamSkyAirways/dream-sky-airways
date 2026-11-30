"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { PlaneTakeoff } from "lucide-react";

const SITE_URL = "https://www.yourdomain.com"; // apna real domain daalo

const COPY = {
  heading: "Delhi to Dubai, Mumbai to London: fares and routes on Dream Sky Airways",
  body: "Search one-way and return fares on Dream Sky Airways, from short hops like Delhi to Mumbai to long sectors such as Mumbai to London. Check seat options before you pay, then use the route links below to land directly on fares for your sector.",
  routesLabel: "Most searched routes",
};

const ROUTES = [
  { label: "Delhi to Mumbai flights", href: "/flights/delhi-to-mumbai" },
  { label: "Delhi to Goa flights", href: "/flights/delhi-to-goa" },
  { label: "Mumbai to Bengaluru flights", href: "/flights/mumbai-to-bengaluru" },
  { label: "Delhi to Dubai flights", href: "/flights/delhi-to-dubai" },
  { label: "Kolkata to Delhi flights", href: "/flights/kolkata-to-delhi" },
  { label: "Delhi to Bangkok flights", href: "/flights/delhi-to-bangkok" },
  { label: "Chennai to Singapore flights", href: "/flights/chennai-to-singapore" },
  { label: "Mumbai to London flights", href: "/flights/mumbai-to-london" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Airline",
      "@id": `${SITE_URL}/#airline`,
      name: "Dream Sky Airways",
      url: SITE_URL,
      description: COPY.body,
    },
    {
      "@type": "ItemList",
      name: "Popular Dream Sky Airways flight routes",
      itemListElement: ROUTES.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.label,
        url: `${SITE_URL}${r.href}`,
      })),
    },
  ],
};

function RouteLink({
  label,
  href,
  hidden = false,
}: {
  label: string;
  href: string;
  hidden?: boolean;
}) {
  return (
    <Link
      href={href}
      tabIndex={hidden ? -1 : undefined}
      className="group flex shrink-0 items-center gap-2.5 rounded-2xl border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-800 shadow-sm transition-all duration-200 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 sm:text-base"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-50 text-red-600 transition-colors group-hover:bg-white/20 group-hover:text-white">
        <PlaneTakeoff className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
      </span>
      {label}
    </Link>
  );
}

export default function AirwaysMarquee() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="airways-heading"
      className="relative z-20 my-10 w-full bg-neutral-100 py-12 text-neutral-900 sm:my-16 sm:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-[1700px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2
            id="airways-heading"
            className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            style={{ fontFamily: "'Fraunces', 'Iowan Old Style', Georgia, serif" }}
          >
            {COPY.heading}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-neutral-600">
            {COPY.body}
          </p>
        </div>

        <p className="mb-5 mt-10 text-sm font-medium tracking-wide text-neutral-500">
          {COPY.routesLabel}
        </p>
      </div>

      {reduceMotion ? (
        <nav
          aria-label="Popular flight routes"
          className="mx-auto max-w-[1700px] px-4 sm:px-8 lg:px-12 xl:px-16"
        >
          <ul className="flex flex-wrap gap-3">
            {ROUTES.map((r) => (
              <li key={r.href}>
                <RouteLink {...r} />
              </li>
            ))}
          </ul>
        </nav>
      ) : (
        <div className="relative overflow-hidden">
          <nav aria-label="Popular flight routes">
            <motion.ul
              className="flex w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
            >
              {ROUTES.map((r) => (
                <li key={r.href} className="mr-3">
                  <RouteLink {...r} />
                </li>
              ))}
              {/* Seamless loop ke liye duplicate set */}
              {ROUTES.map((r) => (
                <li key={`dup-${r.href}`} aria-hidden="true" className="mr-3">
                  <RouteLink {...r} hidden />
                </li>
              ))}
            </motion.ul>
          </nav>

          {/* Soft fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-neutral-100 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-neutral-100 to-transparent" />
        </div>
      )}
    </section>
  );
}