import Navigation from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import Footer from "@/components/sections/Footer";
export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedServices />
      <Footer />
    </main>
  );
}
