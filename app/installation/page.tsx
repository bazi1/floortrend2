import type { Metadata } from "next";
import InstallationHero from "@/components/InstallationHero";
import InstallationProcess from "@/components/InstallationProcess";
import CTABanner from "@/components/CTABanner";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Laminate Installation Services",
  description:
    "From measuring to final cleanup — see the six-step process Floor Trend follows for every laminate flooring installation in North Macedonia.",
};

export default function InstallationPage() {
  return (
    <>
      <InstallationHero />
      <InstallationProcess hideHeader />
      <FAQAccordion />
      <CTABanner />
    </>
  );
}
