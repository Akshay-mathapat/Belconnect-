
// THIS  IS page.tsx 
import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { HowItWorks } from "@/components/sections/HowItWorks";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedServices />
      <HowItWorks />
      {/* Next sections to build:
          <WhyCityConnect />
          <MarketplaceCategories />
          <AIAssistant />
          <JobsBusiness />
          <Testimonials />
          <Statistics />
          <FAQ />
          <CTA />
          <Footer />
      */}
    </main>
  );
}
