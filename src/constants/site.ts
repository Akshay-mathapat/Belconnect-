/* ═══════ Configurable Brand Name ═══════ */
export const SITE_NAME = "CityConnect";

/* ═══════ Service Categories ═══════ */
export const SERVICE_CATEGORIES = [
  { id: "electrical", i18nKey: "services.electrical", icon: "Zap", price: "₹199", arrival: "30 min", gradient: "from-amber-500/10 to-orange-500/10", iconColor: "text-amber-500" },
  { id: "plumbing", i18nKey: "services.plumbing", icon: "Droplets", price: "₹249", arrival: "35 min", gradient: "from-blue-500/10 to-cyan-500/10", iconColor: "text-blue-500" },
  { id: "cleaning", i18nKey: "services.cleaning", icon: "Sparkles", price: "₹499", arrival: "45 min", gradient: "from-emerald-500/10 to-green-500/10", iconColor: "text-emerald-500" },
  { id: "pest-control", i18nKey: "services.pestControl", icon: "Bug", price: "₹599", arrival: "60 min", gradient: "from-red-500/10 to-rose-500/10", iconColor: "text-red-500" },
  { id: "ac-repair", i18nKey: "services.acRepair", icon: "Wind", price: "₹299", arrival: "40 min", gradient: "from-sky-500/10 to-blue-500/10", iconColor: "text-sky-500" },
  { id: "painting", i18nKey: "services.painting", icon: "PaintBucket", price: "₹999", arrival: "Schedule", gradient: "from-violet-500/10 to-purple-500/10", iconColor: "text-violet-500" },
  { id: "salon", i18nKey: "services.salon", icon: "Scissors", price: "₹399", arrival: "45 min", gradient: "from-pink-500/10 to-rose-500/10", iconColor: "text-pink-500" },
  { id: "carpentry", i18nKey: "services.carpentry", icon: "Hammer", price: "₹349", arrival: "50 min", gradient: "from-orange-500/10 to-amber-500/10", iconColor: "text-orange-600" },
] as const;

/* ═══════ Trust Metrics ═══════ */
export const TRUST_METRICS = [
  { value: 10000, suffix: "+", i18nKey: "trust.bookings" },
  { value: 500, suffix: "+", i18nKey: "trust.professionals" },
  { value: 4.8, suffix: "", i18nKey: "trust.rating", isDecimal: true },
  { value: 15, suffix: "+", i18nKey: "trust.categories" },
] as const;

/* ═══════ Testimonials ═══════ */
export const TESTIMONIALS = [
  { name: "Priya Sharma", service: "Home Cleaning", rating: 5, quote: "Absolutely spotless work! The team was punctual, professional, and thorough. Will definitely book again.", avatar: "PS" },
  { name: "Rahul Kulkarni", service: "AC Repair", rating: 5, quote: "Fixed my AC in under an hour. Transparent pricing with no hidden charges. Highly recommend!", avatar: "RK" },
  { name: "Anita Desai", service: "Salon at Home", rating: 5, quote: "Best salon experience without leaving home. The stylist was skilled and used premium products.", avatar: "AD" },
  { name: "Vikram Patil", service: "Electrical", rating: 4, quote: "Quick response, came within 25 minutes. Fixed all wiring issues professionally. Great service.", avatar: "VP" },
  { name: "Sneha Joshi", service: "Plumbing", rating: 5, quote: "Emergency plumbing fixed at midnight! The 24/7 support is a lifesaver. Thank you CityConnect!", avatar: "SJ" },
  { name: "Amit Hegde", service: "Painting", rating: 5, quote: "Transformed our entire apartment. Clean work, no mess left behind. Worth every rupee.", avatar: "AH" },
] as const;

/* ═══════ Belagavi Areas ═══════ */
export const BELAGAVI_AREAS = [
  { name: "Tilakwadi", x: 35, y: 30 },
  { name: "Shahapur", x: 55, y: 20 },
  { name: "Camp", x: 65, y: 45 },
  { name: "Vadgaon", x: 25, y: 60 },
  { name: "Angol", x: 45, y: 70 },
  { name: "Mahantesh Nagar", x: 70, y: 65 },
] as const;

/* ═══════ Nav Links ═══════ */
export const NAV_LINKS = [
  { i18nKey: "nav.home", href: "#" },
  { i18nKey: "nav.services", href: "#services" },
  { i18nKey: "nav.providers", href: "#providers" },
  { i18nKey: "nav.about", href: "#about" },
  { i18nKey: "nav.contact", href: "#contact" },
] as const;
