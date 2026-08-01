import type { Metadata } from "next";
import ProjectsGallery from "@/components/ProjectsGallery";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Gallery — Recent Laminate Flooring Projects",
  description:
    "Browse recent Floor Trend laminate flooring projects across living rooms, bedrooms, offices and commercial spaces in North Macedonia.",
};

export default function GalleryPage() {
  return (
    <>
      <div className="pt-20">
        <ProjectsGallery filterable />
      </div>
      <BeforeAfterSlider />
      <CTABanner />
    </>
  );
}
