export const QUICK_CATEGORIES = [
  "Electrician",
  "Plumber",
  "Cleaning",
  "Salon",
  "AC Repair",
  "Tutor",
  "Painter",
  "Emergency",
] as const;

export const TRUST_METRICS = [
  { value: "100K", suffix: "+", label: "Verified Providers" },
  { value: "4.9", suffix: "★", label: "Average Rating" },
  { value: "1M", suffix: "+", label: "Bookings Completed" },
  { value: "24×7", label: "Emergency Support" },
] as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Jobs", href: "/jobs" },
  { label: "Businesses", href: "/businesses" },
  { label: "Emergency", href: "/emergency" },
  { label: "AI Assistant", href: "/ai" },
] as const;

export const FEATURED_SERVICES = [
  {
    id: "featured-home-cleaning",
    title: "Home Cleaning",
    description: "Deep cleaning by verified professionals, done right the first time.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop",
    price: "From ₹499",
  },
  {
    id: "featured-electrical-repair",
    title: "Electrical Repair",
    description: "Licensed electricians for wiring, fixtures, and emergency fixes.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    price: "From ₹299",
  },
  {
    id: "featured-salon-at-home",
    title: "Salon at Home",
    description: "Certified stylists bring the salon experience to your doorstep.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
    price: "From ₹399",
  },
  {
    id: "featured-appliance-repair",
    title: "Appliance Repair",
    description: "Fast, reliable repair for AC, fridge, washing machine, and more.",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop",
    price: "From ₹349",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Search",
    description: "Tell us what you need and where — our AI matches you with the right verified professional in seconds.",
  },
  {
    step: "02",
    title: "Book",
    description: "Pick a time that works for you. Transparent pricing, no hidden fees, instant confirmation.",
  },
  {
    step: "03",
    title: "Relax",
    description: "Track your provider live, chat in real time, and pay securely once the job is done.",
  },
] as const;
