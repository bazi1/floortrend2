import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Since 2011, Floor Trend has supplied and installed premium laminate flooring from our offices in Tetovo and Gostivar, serving all of North Macedonia.",
};

export default function AboutPage() {
  return (
    <>
      <AboutContent />
      <CTABanner />
    </>
  );
}
