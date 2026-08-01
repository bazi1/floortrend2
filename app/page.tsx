import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedProducts from "@/components/FeaturedProducts";
import InstallationProcess from "@/components/InstallationProcess";
import ProjectsGallery from "@/components/ProjectsGallery";
import Testimonials from "@/components/Testimonials";
import ServiceAreas from "@/components/ServiceAreas";
import FAQAccordion from "@/components/FAQAccordion";
import CTABanner from "@/components/CTABanner";
import ContactSection from "@/components/ContactSection";
import PlankDivider from "@/components/PlankDivider";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <FeaturedProducts />
      <InstallationProcess />
      <div className="text-beige-light dark:text-white/5">
        <PlankDivider />
      </div>
      <ProjectsGallery limit={6} />
      <Testimonials />
      <ServiceAreas />
      <FAQAccordion />
      <CTABanner />
      <ContactSection />
    </>
  );
}
