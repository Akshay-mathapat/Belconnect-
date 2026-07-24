"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Scissors,
  UserRound,
  SprayCan,
  Layers,
  PaintRoller,
  Wind,
  Wrench,
} from "lucide-react";

const categories = [
  { name: "InstaHelp", icon: Sparkles, timing: null },
  { name: "Women's Salon & Spa", icon: Scissors, timing: "45 mins" },
  { name: "Men's Salon & Massage", icon: UserRound, timing: "45 mins" },
  { name: "Cleaning & Pest Control", icon: SprayCan, timing: null },
  { name: "Wall Panels by Revamp", icon: Layers, timing: null },
  { name: "Painting & Waterproofing", icon: PaintRoller, timing: null },
  { name: "AC & Appliance Repair", icon: Wind, timing: "45 mins" },
  { name: "Electrician, Plumber & Carpenter", icon: Wrench, timing: "29 mins" },
];

// Real home-service photos (Unsplash), cropped tight to each tile's exact size.
const collage = {
  topLeft: {
    src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=460&h=440&fit=crop",
    alt: "Electrician working on a home panel",
  },
  topRight: {
    src: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=460&h=260&fit=crop",
    alt: "Plumber repairing a pipe",
  },
  bottomLeft: {
    src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=460&h=170&fit=crop",
    alt: "Professional home cleaner at work",
  },
  bottomRight: {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=460&h=350&fit=crop",
    alt: "Painter finishing a wall",
  },
};

export function Hero() {
  return (
    <section className="relative bg-white">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 py-8 sm:py-10 lg:py-12">
          {/* ===== Left column ===== */}
          <div className="w-full lg:w-[46%] flex flex-col items-center lg:items-start">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#16A34A] mb-3"
            >
              Trusted in every neighbourhood
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-serif text-[30px] sm:text-[36px] md:text-[42px] lg:text-[44px] leading-[1.1] font-medium tracking-tight text-[#111111] max-w-[420px] text-center lg:text-left mb-3"
            >
              Home services,
              <br />
              <span className="italic font-normal">at your doorstep.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[13px] sm:text-sm text-[#555555] max-w-[380px] text-center lg:text-left leading-relaxed mb-6 sm:mb-7"
            >
              Vetted professionals for salon, repair, cleaning, and more —
              booked in seconds, done right the first time.
            </motion.p>

            {/* Services — minimal, no boxed card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="w-full lg:max-w-[480px]"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5">
                {categories.map((cat) => (
                  <motion.div
                    key={cat.name}
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="flex flex-col items-center text-center cursor-pointer group"
                  >
                    <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FAFAFA] border border-[#F0F0F0] flex items-center justify-center mb-2 transition-colors group-hover:bg-[#F5F5F5]">
                      <cat.icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#2B2B2B]" strokeWidth={1.5} />
                      {cat.timing && (
                        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-[#16A34A] text-white text-[7px] sm:text-[8px] font-medium tracking-wide px-1.5 py-0.5 rounded-full whitespace-nowrap">
                          {cat.timing}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-medium text-[#2B2B2B] leading-snug tracking-tight">
                      {cat.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.a
              href="#"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6 sm:mt-7 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#111111] border-b border-[#111111] pb-0.5 hover:gap-2.5 hover:text-[#16A34A] hover:border-[#16A34A] transition-all"
            >
              Explore all services
              <span aria-hidden="true">→</span>
            </motion.a>
          </div>

          {/* ===== Right column — Image collage ===== */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full lg:w-[54%]"
          >
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:max-w-[560px] mx-auto">
              {/* Left sub-column */}
              <div className="flex flex-col gap-2.5 sm:gap-3">
                <div className="relative w-full h-[150px] sm:h-[200px] md:h-[240px] lg:h-[280px] rounded-2xl overflow-hidden group">
                  <img
                    src={collage.topLeft.src}
                    alt={collage.topLeft.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="relative w-full h-[65px] sm:h-[85px] md:h-[100px] lg:h-[110px] rounded-2xl overflow-hidden group">
                  <img
                    src={collage.bottomLeft.src}
                    alt={collage.bottomLeft.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Right sub-column */}
              <div className="flex flex-col gap-2.5 sm:gap-3">
                <div className="relative w-full h-[90px] sm:h-[120px] md:h-[145px] lg:h-[165px] rounded-2xl overflow-hidden group">
                  <img
                    src={collage.topRight.src}
                    alt={collage.topRight.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="relative w-full h-[125px] sm:h-[165px] md:h-[195px] lg:h-[225px] rounded-2xl overflow-hidden group">
                  <img
                    src={collage.bottomRight.src}
                    alt={collage.bottomRight.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}