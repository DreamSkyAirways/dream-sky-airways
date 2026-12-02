import ContactSection from '@/components/ContactSection';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Tour Booking & Enquiry - Dream Sky Airways",
  description: "Contact Dream Sky Airways for tour packages, holiday booking & visa help. Call, 【entity-WhatsApp¦canonical_name=WhatsApp】 or fill the form - we reply within 2 hours.",
  keywords: [
    "contact Dream Sky Airways",
    "tour booking enquiry",
    "holiday package booking",
    "travel agency contact",
    "Dream Sky Airways",
  ],
  alternates: {
    canonical: "https://www.dreamskyairways.com/contact",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Contact Us | Tour Booking & Enquiry - Dream Sky Airways",
    description: "Tour packages, holiday booking & visa help ke liye contact karein. Call ya 【entity-WhatsApp¦canonical_name=WhatsApp】 karein, 2 hours me reply milega.",
    url: "https://www.dreamskyairways.com/contact",
    siteName: "Dream Sky Airways",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.dreamskyairways.com/ogImage.webp",
        width: 1200,
        height: 630,
        alt: "Contact Dream Sky Airways for tour packages booking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Tour Booking & Enquiry - Dream Sky Airways",
    description: "Tour packages, holiday booking & visa help ke liye contact karein. Call ya 【entity-WhatsApp¦canonical_name=WhatsApp】 karein, 2 hours me reply milega.",
    images: ["https://www.dreamskyairways.com/ogImage.webp"],
  },
};

export default function Page() {
  return <ContactSection />;
}
