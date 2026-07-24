"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Clock,
  Heart,
  IndianRupee,
  MapPin,
  Star,
} from "lucide-react";
import { VerifiedMark } from "@/components/ui/VerifiedMark";
import { FEATURED_SERVICES } from "@/constants/site";

// ---------------------------------------------------------------------------
// SERVICES — optional per-item fields: category, rating, reviewCount,
// distanceKm, availableNow, verified. EXTRA_SERVICES expands local coverage;
// move any of these into constants/site.ts once real listings exist.
// ---------------------------------------------------------------------------

type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  price: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  distanceKm?: number;
  availableNow?: boolean;
  verified?: boolean;
};

const EXTRA_SERVICES: Service[] = [
  {
    id: "plumbing",
    title: "Plumbing Repairs",
    description: "Leaks, clogs, and installs handled by licensed plumbers.",
    price: "From ₹499",
    category: "Plumber",
    image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=1200&auto=format&fit=crop",
    rating: 4.8,
    reviewCount: 342,
    distanceKm: 2.1,
    availableNow: true,
    verified: true,
  },
  {
    id: "landscaping",
    title: "Garden & Landscaping",
    description: "Lawn care, pruning, and seasonal garden makeovers.",
    price: "From ₹899",
    category: "Landscaping",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
    reviewCount: 128,
    distanceKm: 3.4,
    availableNow: false,
    verified: true,
  },
  {
    id: "moving",
    title: "Home Moving Help",
    description: "Packing, loading, and careful transport for your move.",
    price: "From ₹1,299",
    category: "Moving",
    image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?q=80&w=1200&auto=format&fit=crop",
    rating: 4.6,
    reviewCount: 97,
    distanceKm: 4.8,
    availableNow: false,
    verified: true,
  },
  {
    id: "pet-grooming",
    title: "Pet Grooming",
    description: "Bath, trim, and nail care from certified groomers.",
    price: "From ₹699",
    category: "Pet Care",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1200&auto=format&fit=crop",
    rating: 4.9,
    reviewCount: 211,
    distanceKm: 1.8,
    availableNow: true,
    verified: true,
  },
  {
    id: "personal-training",
    title: "Personal Training",
    description: "One-on-one fitness coaching, at home or nearby studios.",
    price: "From ₹799",
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
    rating: 4.9,
    reviewCount: 176,
    distanceKm: 2.6,
    availableNow: true,
    verified: true,
  },
  {
    id: "home-security",
    title: "Home Security Setup",
    description: "Camera and smart-lock installation from certified techs.",
    price: "From ₹1,499",
    category: "Security",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
    reviewCount: 84,
    distanceKm: 3.9,
    availableNow: false,
    verified: true,
  },
  {
    id: "electrical",
    title: "Electrical Repairs",
    description: "Wiring, panels, and emergency call-outs from licensed electricians.",
    price: "From ₹599",
    category: "Electrician",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    rating: 4.9,
    reviewCount: 289,
    distanceKm: 1.4,
    availableNow: true,
    verified: true,
  },
  {
    id: "home-cleaning",
    title: "Deep Home Cleaning",
    description: "One-time or recurring cleaning plans for every room.",
    price: "From ₹549",
    category: "Cleaning",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop",
    rating: 4.8,
    reviewCount: 401,
    distanceKm: 1.9,
    availableNow: true,
    verified: true,
  },
  {
    id: "ac-repair",
    title: "AC Servicing & Repair",
    description: "Gas refill, servicing, and installation, same-day slots.",
    price: "From ₹449",
    category: "AC Repair",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
    reviewCount: 156,
    distanceKm: 2.8,
    availableNow: false,
    verified: true,
  },
  {
    id: "carpentry",
    title: "Furniture & Carpentry",
    description: "Custom furniture, repairs, and fittings by skilled carpenters.",
    price: "From ₹699",
    category: "Carpentry",
    image: "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?q=80&w=1200&auto=format&fit=crop",
    rating: 4.6,
    reviewCount: 73,
    distanceKm: 3.2,
    availableNow: false,
    verified: true,
  },
  {
    id: "painting",
    title: "Home Painting",
    description: "Interior and exterior painting with prep and cleanup included.",
    price: "From ₹1,099",
    category: "Painting",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
    reviewCount: 112,
    distanceKm: 4.1,
    availableNow: false,
    verified: true,
  },
  {
    id: "pest-control",
    title: "Pest Control",
    description: "Safe, effective treatments for common household pests.",
    price: "From ₹599",
    category: "Pest Control",
    image: "https://images.unsplash.com/photo-1632834380561-d1e45c229e21?q=80&w=1200&auto=format&fit=crop",
    rating: 4.6,
    reviewCount: 89,
    distanceKm: 2.4,
    availableNow: true,
    verified: true,
  },
];

// No images here anymore — the jobs row is a minimal, text-first card now
// (see JobCard). Keeping this data image-free avoids the broken-thumbnail
// problem entirely for this row instead of just papering over it.
const JOBS = [
  {
    id: "job-electrician",
    title: "Licensed Electrician",
    company: "City Connect Partner Network",
    location: "Andheri East",
    type: "Full-time",
    payRange: "₹28,000–35,000/mo",
    postedDaysAgo: 1,
  },
  {
    id: "job-cleaner",
    title: "Residential Cleaner",
    company: "SparkleHome Services",
    location: "Bandra West",
    type: "Part-time",
    payRange: "₹15,000–20,000/mo",
    postedDaysAgo: 2,
  },
  {
    id: "job-tutor",
    title: "Mathematics Tutor",
    company: "Bright Minds Learning",
    location: "Remote / Powai",
    type: "Contract",
    payRange: "₹500–800/hr",
    postedDaysAgo: 3,
  },
  {
    id: "job-driver",
    title: "Delivery Driver",
    company: "QuickHands Logistics",
    location: "Malad West",
    type: "Full-time",
    payRange: "₹22,000–26,000/mo",
    postedDaysAgo: 1,
  },
  {
    id: "job-technician",
    title: "AC Service Technician",
    company: "CoolFix Services",
    location: "Kurla",
    type: "Full-time",
    payRange: "₹24,000–30,000/mo",
    postedDaysAgo: 5,
  },
];

const BUSINESSES = [
  {
    id: "biz-hardware",
    name: "Patel Hardware & Tools",
    category: "Hardware Store",
    location: "Dadar",
    rating: 4.6,
    reviewCount: 214,
    image: "https://images.unsplash.com/photo-1519520104014-df63821cb6f9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "biz-bakery",
    name: "Blue Oven Bakery",
    category: "Bakery & Cafe",
    location: "Bandra West",
    rating: 4.8,
    reviewCount: 389,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "biz-electronics",
    name: "TechFix Electronics",
    category: "Electronics Repair",
    location: "Andheri West",
    rating: 4.5,
    reviewCount: 167,
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "biz-nursery",
    name: "Green Leaf Nursery",
    category: "Garden Center",
    location: "Powai",
    rating: 4.7,
    reviewCount: 96,
    image: "https://images.unsplash.com/photo-1462530348824-65844534c0ed?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "biz-gym",
    name: "Ironclad Fitness Studio",
    category: "Gym & Fitness",
    location: "Malad West",
    rating: 4.9,
    reviewCount: 271,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
  },
];

function StarRating({ rating, light = false }: { rating: number; light?: boolean }) {
  return (
    <span className="flex items-center gap-0.5">
      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
      <span className={`text-[12.5px] font-semibold ${light ? "text-white" : "text-foreground"}`}>
        {rating.toFixed(1)}
      </span>
    </span>
  );
}

function CategoryPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.06em] text-foreground backdrop-blur-sm">
      {children}
    </span>
  );
}

// Wraps next/image with a graceful fallback. Some Unsplash source URLs
// occasionally 404 / rate-limit, which was silently breaking individual
// cards. Rather than chase specific dead links, every image-backed card
// now degrades to a soft branded placeholder instead of a blank box.
function SafeImage({
  src,
  alt,
  sizes,
  className,
  fallbackLabel,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  fallbackLabel: string;
}) {
  const [broken, setBroken] = useState(false);

  if (broken) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EFE8D8] to-[#DCD3BC] px-4 text-center">
        <span className="font-heading text-[13px] uppercase tracking-[0.04em] text-[#8A8578]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={() => setBroken(true)}
    />
  );
}

function SectionHeader({
  icon: Icon,
  title,
  count,
  onLeft,
  onRight,
  label,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  count?: number;
  onLeft: () => void;
  onRight: () => void;
  label: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex items-center gap-2.5">
        {Icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B98B4E]/10">
            <Icon className="h-4 w-4 text-[#B98B4E]" />
          </span>
        )}
        <div>
          <h3 className="font-heading text-[20px] tracking-[-0.01em] text-foreground sm:text-[24px]">
            {title}
          </h3>
          {typeof count === "number" && (
            <p className="text-[12px] text-muted-foreground">{count} listed nearby</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          className="hidden items-center gap-1 text-[12.5px] font-medium text-foreground transition-opacity hover:opacity-70 sm:flex"
        >
          View all
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLeft}
            aria-label={`Scroll ${label} left`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 hover:border-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onRight}
            aria-label={`Scroll ${label} right`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 hover:border-foreground"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function useRowScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollByCards = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  return { ref, scrollByCards };
}

// Shared edge-fade so every scroll row hints there's more content without
// needing a visible scrollbar. Applied as an inline mask so it composes
// with the existing `no-scrollbar` utility.
const edgeFadeStyle: React.CSSProperties = {
  maskImage: "linear-gradient(to right, transparent 0, black 24px, black calc(100% - 24px), transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0, black 24px, black calc(100% - 24px), transparent 100%)",
};

function ServiceCard({
  service,
  index,
  saved,
  onToggleSave,
}: {
  service: any;
  index: number;
  saved: boolean;
  onToggleSave: (id: string) => void;
}) {
  const id = service.id ?? service.title;
  const verified = service.verified ?? true;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
      className="group w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[22vw]"
    >
      <div className="relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl bg-card ring-1 ring-inset ring-black/5">
        <SafeImage
          src={service.image}
          alt={service.title}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 72vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          fallbackLabel={service.category ?? service.title}
        />

        {/* Permanent bottom gradient so price/badges stay legible over any photo */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        {service.category && (
          <div className="absolute left-3 top-3">
            <CategoryPill>{service.category}</CategoryPill>
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(id);
          }}
          aria-label={saved ? "Remove from saved" : "Save"}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow-sm transition-transform duration-200 hover:scale-110 active:scale-90"
        >
          <motion.span
            key={saved ? "saved" : "unsaved"}
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
          >
            <Heart className={`h-4 w-4 transition-colors ${saved ? "fill-rose-500 text-rose-500" : "text-foreground"}`} />
          </motion.span>
        </button>

        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          {service.availableNow ? (
            <span className="flex items-center gap-1 text-[11px] font-medium text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available now
            </span>
          ) : (
            <span />
          )}
          <span className="flex translate-y-2 items-center gap-1 text-[12px] font-semibold text-white opacity-0 [text-shadow:0_1px_6px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View details
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-heading text-[17px] tracking-[-0.01em] text-foreground">
              {service.title}
            </h3>
            {verified && <VerifiedMark size={13} delay={index * 0.03 + 0.2} className="shrink-0 text-emerald-600" />}
          </div>
          <p className="mt-1 line-clamp-1 text-[13px] leading-[1.5] text-muted-foreground">
            {service.description}
          </p>
        </div>
        {typeof service.rating === "number" && <StarRating rating={service.rating} />}
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="text-[13px] font-medium text-foreground">{service.price}</p>
        {typeof service.distanceKm === "number" && (
          <span className="flex items-center gap-0.5 text-[11px] text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {service.distanceKm} km
          </span>
        )}
      </div>
    </motion.div>
  );
}

// Minimal, text-first job card — deliberately monochrome. Job type is a
// plain uppercase label (no colored badge per type), and the single accent
// color used anywhere on the card is the site's own brand tone (#B98B4E),
// reserved for the "New" indicator only. Everything else is ink, muted
// gray, and hairline borders. Feel comes from motion (lift, tap-scale,
// arrow nudge), not from a palette.
function JobCard({ job, index }: { job: any; index: number }) {
  const isNew = job.postedDaysAgo <= 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.97 }}
      className="group relative w-[74vw] shrink-0 cursor-pointer snap-start rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-[0_18px_40px_-28px_rgba(22,20,15,0.3)] sm:w-[300px] lg:w-[280px]"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          {job.type}
        </span>
        {isNew && (
          <span className="flex items-center gap-1 text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#B98B4E]">
            <span className="h-1 w-1 rounded-full bg-[#B98B4E]" />
            New
          </span>
        )}
      </div>

      <h3 className="mt-3 line-clamp-1 font-heading text-[17px] tracking-[-0.01em] text-foreground">
        {job.title}
      </h3>
      <p className="mt-1 truncate text-[13px] text-muted-foreground">{job.company}</p>

      <div className="mt-3 flex items-center gap-1.5 text-[12px] text-muted-foreground">
        <MapPin className="h-3 w-3 shrink-0" />
        <span className="truncate">{job.location}</span>
        <span className="shrink-0 text-border">•</span>
        <Clock className="h-3 w-3 shrink-0" />
        <span className="shrink-0">{job.postedDaysAgo}d ago</span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-4">
        <p className="flex items-center gap-0.5 font-heading text-[15px] font-semibold text-foreground">
          <IndianRupee className="h-3.5 w-3.5" />
          {job.payRange.replace(/^₹/, "")}
        </p>
        <span className="flex items-center gap-1 text-[12px] font-medium text-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
          Apply
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </motion.div>
  );
}

function BusinessCard({ business, index }: { business: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="group w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[22vw]"
    >
      <div className="relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl bg-card ring-1 ring-inset ring-black/5">
        <SafeImage
          src={business.image}
          alt={business.name}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 72vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          fallbackLabel={business.category ?? business.name}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        <div className="absolute left-3 top-3">
          <CategoryPill>{business.category}</CategoryPill>
        </div>

        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1 text-[11px] text-white/90 [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
            <MapPin className="h-3 w-3" />
            {business.location}
          </span>
          <span className="flex translate-y-2 items-center gap-1 text-[12px] font-semibold text-white opacity-0 [text-shadow:0_1px_6px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View business
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate font-heading text-[17px] tracking-[-0.01em] text-foreground">{business.name}</h3>
          <p className="mt-1 text-[13px] text-muted-foreground">{business.reviewCount} reviews</p>
        </div>
        <StarRating rating={business.rating} />
      </div>
    </motion.div>
  );
}

export function FeaturedServices() {
  const allServices = useMemo<Service[]>(() => [...FEATURED_SERVICES, ...EXTRA_SERVICES], []);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const servicesScroll = useRowScroll();
  const jobsScroll = useRowScroll();
  const businessesScroll = useRowScroll();

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      {/* Soft ambient backdrop so the section doesn't sit on flat white —
          subtle, off to the side, never behind the text for contrast. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 -z-10 h-72 w-72 rounded-full bg-[#B98B4E]/10 blur-3xl"
      />

      <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">— Featured</p>
      <h2 className="mt-4 max-w-xl font-heading text-[36px] tracking-[-0.01em] leading-[1.05] text-foreground sm:text-[52px]">
        Everything local, <span className="italic font-normal">in one place</span>.
      </h2>

      {/* ONE row: all services mixed together, no per-category stacking */}
      <div className="mt-14">
        <SectionHeader
          title="Popular services"
          count={allServices.length}
          label="services"
          onLeft={() => servicesScroll.scrollByCards(-1)}
          onRight={() => servicesScroll.scrollByCards(1)}
        />
        <div
          ref={servicesScroll.ref}
          style={edgeFadeStyle}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-1"
        >
          {allServices.map((service, i) => (
            <ServiceCard
              key={service.id ?? service.title}
              service={service}
              index={i}
              saved={savedIds.has(service.id ?? service.title)}
              onToggleSave={toggleSaved}
            />
          ))}
        </div>
      </div>

      {/* ONE row: jobs — minimal cards, no photos, tighter gap so more
          peek into view at once (reads more like a fast feed than a
          gallery). */}
      <div className="mt-16">
        <SectionHeader
          icon={Briefcase}
          title="Jobs near you"
          count={JOBS.length}
          label="jobs"
          onLeft={() => jobsScroll.scrollByCards(-1)}
          onRight={() => jobsScroll.scrollByCards(1)}
        />
        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground sm:hidden">
          <span>Swipe to explore</span>
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRight className="h-3 w-3" />
          </motion.span>
        </div>
        <div
          ref={jobsScroll.ref}
          style={edgeFadeStyle}
          className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-1"
        >
          {JOBS.map((job, i) => (
            <JobCard key={job.id} job={job} index={i} />
          ))}
        </div>
      </div>

      {/* ONE row: businesses */}
      <div className="mt-16">
        <SectionHeader
          icon={Building2}
          title="Local businesses"
          count={BUSINESSES.length}
          label="businesses"
          onLeft={() => businessesScroll.scrollByCards(-1)}
          onRight={() => businessesScroll.scrollByCards(1)}
        />
        <div
          ref={businessesScroll.ref}
          style={edgeFadeStyle}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-1"
        >
          {BUSINESSES.map((business, i) => (
            <BusinessCard key={business.id} business={business} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}