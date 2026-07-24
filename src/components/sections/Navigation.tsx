"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ChevronDown, Briefcase, Building2, UserSearch, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const REGISTER_OPTIONS = [
  {
    label: "Service Provider",
    description: "List your services and get bookings",
    href: "/register/service-provider",
    icon: Briefcase,
  },
  {
    label: "Business",
    description: "Register your business on City Connect",
    href: "/register/business",
    icon: Building2,
  },
  {
    label: "Job Seeker",
    description: "Find work opportunities near you",
    href: "/register/job-seeker",
    icon: UserSearch,
  },
];

// Rotates through the "Search for '...'" hint, Urban-Company style, so the
// bar hints at what people can search for instead of a static placeholder.
const SEARCH_EXAMPLES = [
  "AC repair",
  "Home cleaning",
  "Electrician",
  "Salon at home",
  "Plumber",
  "Pet grooming",
];

// Height of the fixed header. Kept in one place so the spacer below
// and any page-level offsets always stay in sync with the real height.
const HEADER_HEIGHT = 64; // px

// Shared search bar — used in the desktop header (centered, fixed width)
// and again pinned to the top of the mobile menu (full width). No nav
// links to replace it competed for attention, so this is now the primary
// way people get into the product from the header.
function ServiceSearch({ className = "" }: { className?: string }) {
  const [value, setValue] = useState("");
  const [exampleIndex, setExampleIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setExampleIndex((i) => (i + 1) % SEARCH_EXAMPLES.length);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className={`group relative flex h-10 w-full items-center gap-2 rounded-full border border-border bg-card px-4 transition-colors duration-300 focus-within:border-foreground/40 ${className}`}
    >
      <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Search for a service"
        className="h-full w-full min-w-0 bg-transparent text-[13.5px] text-foreground outline-none"
      />
      {value === "" && (
        <div className="pointer-events-none absolute inset-y-0 left-10 right-4 flex items-center overflow-hidden whitespace-nowrap text-[13.5px] text-muted-foreground">
          <span className="shrink-0">Search for&nbsp;</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={SEARCH_EXAMPLES[exampleIndex]}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="truncate font-medium text-foreground/80"
            >
              &lsquo;{SEARCH_EXAMPLES[exampleIndex]}&rsquo;
            </motion.span>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open, and always close
  // the mobile menu if the viewport grows back to desktop size.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-foreground"
        style={{ scaleX: progress }}
      />
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-border/60 bg-background/80 backdrop-blur-md"
            : "border-b border-transparent bg-background/60 backdrop-blur-sm"
        }`}
        style={{ height: HEADER_HEIGHT }}
      >
        <nav className="mx-auto flex h-full w-full max-w-6xl items-center justify-between gap-4 px-6 sm:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2 group">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-black opacity-75 transition-transform duration-300 group-hover:scale-150" />
            </span>
            <span className="whitespace-nowrap font-heading text-[16px] tracking-[-0.01em] text-black">
              City Connect
            </span>
          </Link>

          {/* Service search — replaces the old Services/Jobs/Businesses
              links. Centered, takes the header's free space on desktop. */}
          <div className="hidden flex-1 justify-center md:flex">
            <ServiceSearch className="max-w-sm" />
          </div>

          {/* Desktop actions */}
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="whitespace-nowrap text-[13.5px] text-black hover:bg-black/5 hover:text-black"
                >
                  Register as
                  <ChevronDown className="ml-1 h-3.5 w-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                {REGISTER_OPTIONS.map((option) => (
                  <DropdownMenuItem key={option.href} asChild>
                    <Link
                      href={option.href}
                      className="flex items-start gap-3 py-2"
                    >
                      <option.icon className="mt-0.5 h-4 w-4 shrink-0 text-black/60" />
                      <span className="flex flex-col">
                        <span className="text-[13.5px] font-medium text-black">
                          {option.label}
                        </span>
                        <span className="text-[12px] text-black/50">
                          {option.description}
                        </span>
                      </span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              className="whitespace-nowrap text-[13.5px] text-black hover:bg-black/5 hover:text-black"
            >
              Login
            </Button>
            <motion.div whileTap={{ scale: 0.96 }}>
              <Button className="whitespace-nowrap rounded-xl bg-black text-[13.5px] text-white hover:bg-black/85">
                Get Started
              </Button>
            </motion.div>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-black transition-colors hover:bg-black/5 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </motion.header>

      {/* Spacer: reserves the header's height in normal document flow so
          page/hero content is never covered by the fixed header, on any
          screen size. */}
      <div style={{ height: HEADER_HEIGHT }} aria-hidden="true" />

      {/* Mobile menu panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-md md:hidden"
            style={{ top: HEADER_HEIGHT }}
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col overflow-y-auto px-6 py-6"
            >
              {/* Search now leads the mobile menu too, in place of the
                  old Services/Jobs/Businesses link list. */}
              <ServiceSearch />

              <div className="my-5 h-px bg-black/10" />

              <p className="px-3 pb-2 text-[12px] font-medium uppercase tracking-wide text-black/40">
                Register as
              </p>
              <div className="flex flex-col gap-1">
                {REGISTER_OPTIONS.map((option) => (
                  <Link
                    key={option.href}
                    href={option.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-start gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-black/5"
                  >
                    <option.icon className="mt-0.5 h-4 w-4 shrink-0 text-black/60" />
                    <span className="flex flex-col">
                      <span className="text-[14px] font-medium text-black">
                        {option.label}
                      </span>
                      <span className="text-[12px] text-black/50">
                        {option.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-2 pt-6">
                <Button
                  variant="outline"
                  className="w-full justify-center text-[14px] text-black"
                  onClick={() => setMobileOpen(false)}
                >
                  Login
                </Button>
                <Button
                  className="w-full justify-center rounded-xl bg-black text-[14px] text-white hover:bg-black/85"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}