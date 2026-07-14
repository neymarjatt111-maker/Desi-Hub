import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import BrandsSection from "@/components/home/BrandsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import StatsSection from "@/components/home/StatsSection";
import ManufacturingSection from "@/components/home/ManufacturingSection";
import CertificationsSection from "@/components/home/CertificationsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import MediaSection from "@/components/home/MediaSection";
import LabTestedSection from "@/components/home/LabTestedSection";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <BrandsSection />
      <WhyChooseUs />
      <ManufacturingSection />
      <CertificationsSection />
      <TestimonialsSection />
      <MediaSection />
      <LabTestedSection />
      <ContactCTA />
    </>
  );
}
