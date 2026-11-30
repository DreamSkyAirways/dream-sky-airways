"use client";

import AirlineSlider from "@/components/AirlineSlider";
import ContactCTA from "@/components/homePage/ContactCTA";
import CustomersSaying from "@/components/homePage/CustomerSaying";
import FAQSection from "@/components/homePage/FAQSection";
import DarkBookingSearch from "@/components/homePage/DarkBookingSearch";
import AirwaysMarquee from "@/components/homePage/AirwaysMarquee";
import FeaturedPackages from "@/components/homePage/FeaturedPackages";
import HeroShowcase from "@/components/homePage/HeroShowcase";
import PopularDestinations from "@/components/homePage/PopularDestinations";
import Statistics from "@/components/homePage/Statistics";
import WhyChooseUs from "@/components/homePage/WhyChooseUs";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-slate-50">
      {/* Hero + Booking Search */}
      <section className="relative w-full text-white">
        <HeroShowcase />
        <DarkBookingSearch />
      </section>

      {/* Marquee */}
      <AirwaysMarquee />

      {/* Rest of the page */}
      <section className="bg-white text-gray-900">
        <PopularDestinations />

        <div className="mt-4 sm:mt-6">
          <FeaturedPackages />
        </div>

        <div className="mt-8 sm:mt-12">
          <WhyChooseUs />
        </div>

        <div className="mt-8 sm:mt-12">
          <Statistics />
        </div>

        {/* <AirlineSlider /> */}

        <CustomersSaying />
        <FAQSection />
        <ContactCTA />
      </section>
    </main>
  );
}