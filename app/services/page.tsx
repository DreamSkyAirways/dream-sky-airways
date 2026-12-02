import React from 'react'
import HeroOne from '@/components/services/HeroOne'
import Details from '@/components/services/Details'
import WhyChooseUs from '@/components/services/WhyChooseUs'
import Statics from '@/components/services/Statics'

export const metadata = {
  title: 'Tour & Travel Services | Holiday Packages - Dream Sky Airways',
  description:
    'Book tour & travel services with Dream Sky Airways - holiday packages, honeymoon trips, hotel booking, cab, flight & visa assistance in India.',
  keywords: ['tour and travel services', 'holiday packages India', 'honeymoon packages', 'Dream Sky Airways'],
  openGraph: {
    title: 'Tour & Travel Services | Holiday Packages - Dream Sky Airways',
    description: 'Holiday packages, honeymoon & family trips, hotel, cab, flight & visa assistance - all in one place.',
    url: 'https://dreamskyairways.com/services',
    type: 'website',
  },
  alternates: {
    canonical: 'https://dreamskyairways.com/services',
  },
}

export default function ServicesPage() {
  return (
    <main className="bg-white text-black w-full overflow-x-hidden space-y-0">
      <HeroOne />
      <Details />
      <Statics />
      <WhyChooseUs />
    </main>
  )
}