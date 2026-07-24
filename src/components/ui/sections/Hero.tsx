"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { NAV_LINKS } from "@/constants/site";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the fullscreen menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? "bg-black/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        {/* Hairline bottom border only appears once scrolled — flat bar,
            no card, no shadow, no rounded corners. Sits on top of the
            letterbox, doesn't fight it. */}
        <div
          className={`border-b transition-colors duration-500 ${
            scrolled ? "border-white/10" : "border-transparent"
          }`}
        >
          <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:h-20 sm:px-10">
            <Link
              href="/"
              className="font-mono text-[11px] uppercase tracking-[0.32em] text-white"
            >
              City Connect
            </Link>

            {/* Desktop: text links only, no pills, no hover backgrounds —
                just an underline that draws in, same as the hero's grow-word */}
            <div className="hidden items-center gap-10 md:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative py-1 text-[12.5px] uppercase tracking-[0.14em] text-white/60 transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-white transition-all duration-300 ease-out group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Desktop right side: one quiet link, one outlined action —
                same restraint as the hero's single "Begin" button */}
            <div className="hidden items-center gap-8 md:flex">
              <Link
                href="/login"
                className="text-[12.5px] uppercase tracking-[0.14em] text-white/60 transition-colors duration-300 hover:text-white"
              >
                Login
              </Link>
              <Link
                href="/get-started"
                className="border border-white/25 px-6 py-2.5 text-[11.5px] uppercase tracking-[0.18em] text-white transition-colors duration-500 hover:border-white hover:bg-white hover:text-black"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile toggle: two lines that morph into an X, no icon library
                swap needed for the closed state — keeps the same restrained
                line-based visual language as the rest of the nav */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-8 w-8 flex-col items-end justify-center gap-[5px] md:hidden"
            >
              <span className="h-px w-6 bg-white transition-all duration-300" />
              <span className="h-px w-4 bg-white/70 transition-all duration-300" />
            </button>
          </nav>
        </div>
      </motion.header>

      {/* FULLSCREEN TAKEOVER MENU — not a dropdown. A dropdown says "widget."
          A fullscreen black cut says "scene change," which matches the
          cinematic register of the hero. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-[60] flex flex-col bg-black"
          >
            <div className="flex h-16 items-center justify-between px-6 sm:h-20 sm:px-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-white">
                City Connect
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-white/70 transition-colors hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-2 px-6 sm:px-10">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: EASE }}
                  className="overflow-hidden border-b border-white/10 py-5"
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-heading text-[13vw] leading-none tracking-[-0.02em] text-white/90 transition-colors hover:text-white sm:text-[64px]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              className="flex flex-col gap-4 px-6 pb-10 sm:flex-row sm:items-center sm:justify-between sm:px-10"
            >
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="text-[13px] uppercase tracking-[0.14em] text-white/50"
              >
                Login
              </Link>
              <Link
                href="/get-started"
                onClick={() => setOpen(false)}
                className="w-fit border border-white/25 px-7 py-3 text-[12px] uppercase tracking-[0.18em] text-white transition-colors duration-500 hover:border-white hover:bg-white hover:text-black"
              >
                Get Started
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}