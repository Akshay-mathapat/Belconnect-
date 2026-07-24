"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Briefcase, Building2, Star } from "lucide-react";
import { VerifiedMark } from "@/components/ui/VerifiedMark";
import { TRUST_METRICS } from "@/constants/site";

const EASE = [0.16, 1, 0.3, 1] as const;
const SLIDE_MS = 5000;

// ---------------------------------------------------------------------------
// SLIDES — each slide is one of three variants:
//   "service"  → consumer-facing service categories, shows a star rating
//   "jobs"     → job seeker persona, shows an openings stat + briefcase icon
//   "business" → business/advertiser persona, shows a listings stat + building icon
// The bottom-left badge on the image renders differently per variant, but
// everything else (headline, caption, CTA, progress rail) is shared.
// ---------------------------------------------------------------------------

const SLIDES = [
  {
    id: "electrical",
    variant: "service" as const,
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1600&auto=format&fit=crop",
    alt: "Electrician working with precision in dim light",
    eyebrow: "Electrical",
    headline: ["Wired,", "worry-free."],
    caption:
      "Licensed electricians dispatched in minutes — wiring, panels, and emergency call-outs handled without the guesswork.",
    cta: "Find an electrician",
    rating: "4.9",
  },
  {
    id: "cleaning",
    variant: "service" as const,
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1600&auto=format&fit=crop",
    alt: "Professional cleaning a bright modern home",
    eyebrow: "Home Cleaning",
    headline: ["Spotless,", "on schedule."],
    caption:
      "Deep cleaning done right the first time, with recurring plans that fit your week instead of fighting it.",
    cta: "Book a cleaner",
    rating: "4.8",
  },
  {
    id: "salon",
    variant: "service" as const,
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop",
    alt: "Salon treatment delivered at home",
    eyebrow: "Salon at Home",
    headline: ["Trust,", "found."],
    caption:
      "Premium salon care brought to your door, from certified stylists who bring the studio with them.",
    cta: "Browse stylists",
    rating: "4.9",
  },
  {
    id: "job-seekers",
    variant: "jobs" as const,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop",
    alt: "Job seeker reviewing openings on a laptop",
    eyebrow: "For Job Seekers",
    headline: ["Work,", "found nearby."],
    caption:
      "Search local openings, apply in a few taps, and track every application from one place — no more scattered listings.",
    cta: "Browse jobs",
    stat: { value: "500+", label: "Open roles" },
  },
  {
    id: "tutoring",
    variant: "service" as const,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop",
    alt: "Tutor teaching a student",
    eyebrow: "Tutoring",
    headline: ["Taught,", "your way."],
    caption:
      "Expert tutors matched to your goals, subject, and pace — not a generic curriculum.",
    cta: "Match a tutor",
    rating: "4.9",
  },
  {
    id: "ac-repair",
    variant: "service" as const,
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=1600&auto=format&fit=crop",
    alt: "Technician servicing an air conditioning unit",
    eyebrow: "AC Repair",
    headline: ["Cool,", "reliably."],
    caption:
      "Certified AC technicians for servicing, gas refill, and installation — same-day slots when the heat won't wait.",
    cta: "Book AC service",
    rating: "4.8",
  },
  {
    id: "business-profiles",
    variant: "business" as const,
    image:
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1600&auto=format&fit=crop",
    alt: "Local shop owner setting up their storefront",
    eyebrow: "For Businesses",
    headline: ["Grow,", "close to home."],
    caption:
      "Create a verified profile, list your services or openings, and get discovered by customers already searching nearby.",
    cta: "List your business",
    stat: { value: "2.4K+", label: "Local businesses" },
  },
  {
    id: "electronics-repair",
    variant: "service" as const,
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1600&auto=format&fit=crop",
    alt: "Technician repairing a circuit board",
    eyebrow: "TV & Electronics",
    headline: ["Fixed,", "fast."],
    caption:
      "TVs, home theatres, and appliances repaired by technicians who diagnose it right the first time.",
    cta: "Repair my TV",
    rating: "4.7",
  },
  {
    id: "mobile-repair",
    variant: "service" as const,
    image:
      "https://images.unsplash.com/photo-1746005718007-f7049ff86c6c?q=80&w=1600&auto=format&fit=crop",
    alt: "Disassembled smartphone laid out for repair",
    eyebrow: "Mobile Repair",
    headline: ["Cracked,", "not broken."],
    caption:
      "Screen swaps, battery replacements, and diagnostics from technicians who come to you.",
    cta: "Fix my phone",
    rating: "4.8",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -14 },
};

// Small helper so the left-column trust line and CTA icon can reflect
// which persona is active (consumer / job seeker / business) without
// scattering variant checks all over the JSX.
function personaIcon(variant: "service" | "jobs" | "business") {
  if (variant === "jobs") return Briefcase;
  if (variant === "business") return Building2;
  return null;
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = SLIDES.length;
  const slide = SLIDES[active];
  const PersonaIcon = personaIcon(slide.variant);

  const go = (dir: 1 | -1) =>
    setActive((p) => (p + dir + total) % total);

  // Autoplay: fires on mount (active=0, paused=false initially) and every
  // time `active` changes after that, so the loop is already running the
  // moment the page loads — not waiting for any user interaction.
  useEffect(() => {
    if (reduceMotion || paused) return;
    const t = setTimeout(() => go(1), SLIDE_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, paused, reduceMotion]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      className="relative w-full overflow-hidden bg-[#F7F5F1]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 min-[420px]:gap-10 min-[420px]:px-5 min-[420px]:py-14 sm:px-8 sm:py-16 md:gap-12 md:px-10 md:py-20 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-0 lg:min-h-[100dvh]">
        {/* LEFT — unchanged */}
        <div className="order-2 flex min-w-0 flex-col lg:order-1">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-5 flex items-center gap-3 sm:mb-7 md:mb-8"
          >
            <span className="h-px w-8 bg-[#B98B4E]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8A8578] sm:text-[11px] sm:tracking-[0.28em]">
              City Connect
            </span>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={reduceMotion ? undefined : "hidden"}
              animate="show"
              exit={reduceMotion ? undefined : "exit"}
              variants={fadeUp}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B98B4E] sm:mb-3 sm:text-[11px] sm:tracking-[0.22em]">
                {PersonaIcon && <PersonaIcon className="h-3 w-3 shrink-0" />}
                {slide.eyebrow}
              </p>

              <h1 className="break-words font-heading text-[clamp(2.1rem,8vw,4.75rem)] font-bold uppercase leading-[0.96] tracking-[-0.01em] text-[#16140F] sm:leading-[0.94] sm:tracking-[-0.02em] md:text-[clamp(3rem,6.4vw,4.75rem)]">
                {slide.headline[0]}
                <br />
                {slide.headline[1]}
              </h1>

              <p className="mt-4 max-w-sm text-[14px] leading-[1.65] text-[#6B675F] sm:mt-6 sm:text-[15px] sm:leading-[1.7] md:text-[16px]">
                {slide.caption}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4 md:mt-10">
            <button className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap bg-[#16140F] px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 sm:px-6 sm:py-3.5 sm:text-[12px] sm:tracking-[0.14em] md:px-7 md:py-4">
              {slide.cta}
              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <div className="flex min-w-0 items-center gap-1.5 text-[#16140F]">
              <VerifiedMark className="h-4 w-4 shrink-0 text-[#B98B4E]" />
              <span className="truncate text-[12px] text-[#6B675F] sm:text-[13px]">
                {TRUST_METRICS?.[0]
                  ? `${TRUST_METRICS[0].value}${
                      "suffix" in TRUST_METRICS[0] ? TRUST_METRICS[0].suffix : ""
                    } ${TRUST_METRICS[0].label.toLowerCase()}`
                  : "Verified providers"}
              </span>
            </div>
          </div>

          <div className="mt-10 flex w-full items-center gap-4 sm:mt-14 md:mt-16">
            <div className="flex shrink-0 items-baseline gap-1 font-heading leading-none text-[#16140F]">
              <span className="text-[26px] font-bold tabular-nums sm:text-[28px] md:text-[32px] lg:text-[34px]">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="text-[12px] leading-none text-[#B3AEA1] sm:text-[13px]">
                /{String(total).padStart(2, "0")}
              </span>
            </div>

            <div className="h-px flex-1 bg-[#E4E0D8]" />

            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={() => go(-1)}
                aria-label="Previous"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4E0D8] text-[#16140F] transition-colors duration-300 hover:border-[#16140F]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4E0D8] text-[#16140F] transition-colors duration-300 hover:border-[#16140F]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Slides"
            className="mt-5 grid gap-2 sm:mt-6"
            style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
          >
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                aria-label={`Show ${s.eyebrow}`}
                className="group relative h-1.5 w-full overflow-hidden rounded-full bg-[#E4E0D8]"
              >
                <span
                  className="block h-full bg-[#16140F]"
                  style={{
                    width: i < active ? "100%" : i > active ? "0%" : undefined,
                    animation:
                      i === active && !reduceMotion
                        ? `dashFill ${SLIDE_MS}ms linear forwards`
                        : undefined,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                />
              </button>
            ))}
          </div>
          <style>{`
            @keyframes dashFill { from { width: 0% } to { width: 100% } }
            @keyframes driftLines {
              from { background-position: 0 0; }
              to { background-position: 200px 200px; }
            }
          `}</style>
        </div>

        {/* RIGHT — image column, made fully fluid. Every value that used
            to jump at sm:/lg: breakpoints (background inset, corner clip
            size, max width) now scales continuously via clamp()/vw so
            there's no width where it's "between" two tuned states. */}
        <div className="order-1 flex min-w-0 justify-center px-2 lg:order-2 lg:justify-end lg:px-0">
          <div
            className="relative aspect-[4/5] w-full mx-auto lg:mx-0"
            style={{
              maxWidth: "min(92vw, 420px)",
              ["--frame-inset" as string]: "clamp(0.75rem, 2.2vw, 2rem)",
              ["--corner-clip" as string]: "clamp(28px, 8vw, 48px)",
            }}
          >
            <div
              aria-hidden
              className="absolute -z-10 opacity-40"
              style={{
                inset: "calc(-1 * var(--frame-inset))",
                backgroundImage:
                  "repeating-linear-gradient(135deg, #D8D2C2 0px, #D8D2C2 1px, transparent 1px, transparent 14px)",
                animation: reduceMotion ? undefined : "driftLines 30s linear infinite",
              }}
            />

            <div
              className="relative h-full w-full overflow-hidden bg-[#EFE8D8] shadow-[0_20px_50px_-24px_rgba(22,20,15,0.4)]"
              style={{
                clipPath:
                  "polygon(var(--corner-clip) 0, 100% 0, 100% 100%, 0 100%, 0 var(--corner-clip))",
              }}
            >
              <AnimatePresence mode="sync">
                <motion.div
                  key={slide.id}
                  initial={
                    reduceMotion
                      ? undefined
                      : { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }
                  }
                  animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={active === 0}
                    sizes="(min-width: 1024px) 460px, min(420px, 92vw)"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Corner badge — star rating for service slides, a persona
                stat (openings / businesses listed) for jobs & business
                slides. Keeps one shared container so layout doesn't shift
                between slide types. */}
            <div className="absolute bottom-0 left-0 flex items-center gap-2 border-t border-r border-[#16140F]/10 bg-[#F7F5F1] px-3 py-1.5 sm:px-4 sm:py-2">
              {slide.variant === "service" ? (
                <>
                  <span className="font-heading text-[13px] font-semibold tabular-nums text-[#16140F] sm:text-[14px]">
                    {slide.rating}
                  </span>
                  <Star className="h-3 w-3 shrink-0 fill-[#B98B4E] text-[#B98B4E]" />
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#8A8578] sm:text-[9px]">
                    Rated
                  </span>
                </>
              ) : (
                <>
                  <span className="font-heading text-[13px] font-semibold tabular-nums text-[#16140F] sm:text-[14px]">
                    {slide.stat.value}
                  </span>
                  {PersonaIcon && (
                    <PersonaIcon className="h-3 w-3 shrink-0 text-[#B98B4E]" />
                  )}
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#8A8578] sm:text-[9px]">
                    {slide.stat.label}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}