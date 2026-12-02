import type { Metadata } from "next";
import type { ReactNode } from "react";
import { servicePageSeo } from "@/lib/seo";

export const metadata: Metadata = servicePageSeo(
  "Tour & Travel Services | Holiday Packages - Dream Sky Airways",
  "Book tour & travel services with Dream Sky Airways - holiday packages, honeymoon & family trips, hotel booking, cab & visa assistance in India.",
  "/services",
  [
    "tour and travel services",
    "holiday packages India",
    "domestic tour packages",
    "honeymoon packages",
    "family vacation packages",
    "Dream Sky Airways",
  ]
);

export default function ServicesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}