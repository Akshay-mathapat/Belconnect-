import Navigation from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { TrustMetrics } from "@/components/sections/TrustMetrics";
import { ServiceCategories } from "@/components/sections/ServiceCategories";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProviderRecruitment } from "@/components/sections/ProviderRecruitment";
import { Testimonials } from "@/components/sections/Testimonials";
import { LocalFocus } from "@/components/sections/LocalFocus";
import { MobileApp } from "@/components/sections/MobileApp";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <TrustMetrics />
      <ServiceCategories />
      <HowItWorks />
      <WhyChooseUs />
      <ProviderRecruitment />
      <Testimonials />
      <LocalFocus />
      <MobileApp />
      <Footer />
    </main>
  );
}
