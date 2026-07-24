"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  CalendarCheck,
  Smartphone,
  Sparkles,
  ArrowRight,
  Home,
  Briefcase,
  Store,
  SearchCheck,
  ArrowUpRight,
} from "lucide-react";

/* ── Service Categories ── */
const categories = [
  {
    icon: Home,
    title: "Home Essentials",
    desc: "Cleaning, plumbing, electrical, appliance repair and everyday home needs.",
    tag: "Most Popular",
  },
  {
    icon: Briefcase,
    title: "Service Provider",
    desc: "Find or become a verified service professional in your city.",
    tag: "For Pros",
  },
  {
    icon: Store,
    title: "Business Listing",
    desc: "List your business and reach thousands of local customers instantly.",
    tag: "Grow",
  },
  {
    icon: SearchCheck,
    title: "Job Seeking",
    desc: "Discover local opportunities and connect with employers near you.",
    tag: "New",
  },
];

/* ── Why Us ── */
const features = [
  {
    icon: ShieldCheck,
    title: "Verified Pros",
    desc: "Background-checked and vetted before they reach you.",
  },
  {
    icon: CalendarCheck,
    title: "Instant Booking",
    desc: "Pick a slot, confirm in seconds. No back and forth.",
  },
  {
    icon: Smartphone,
    title: "Live Tracking",
    desc: "Real-time updates from booking to completion.",
  },
  {
    icon: Sparkles,
    title: "Quality Guaranteed",
    desc: "Transparent pricing and 30-day service warranty.",
  },
];

const steps = [
  { num: "01", title: "Search", desc: "Find what you need" },
  { num: "02", title: "Book", desc: "Pick a time that works" },
  { num: "03", title: "Relax", desc: "We handle the rest" },
];

const stats = [
  { value: "50K+", label: "Customers" },
  { value: "2,000+", label: "Professionals" },
  { value: "4.9", label: "Avg Rating" },
];

export function FeaturedServices() {
  return (
    <>
      {/* ========== SERVICE CATEGORIES ========== */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <p className="text-sm font-medium tracking-widest uppercase text-[#1F5F5B]">
              Explore
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Everything your city needs.
            </h2>
          </motion.div>

          {/* Category Cards */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories.map((cat, i) => (
              <motion.a
                key={cat.title}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="group relative flex items-start gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8
                           transition-all duration-300 hover:border-[#1F5F5B]/30 hover:shadow-lg hover:shadow-[#1F5F5B]/5"
              >
                {/* Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 transition-colors
                                group-hover:bg-[#1F5F5B] group-hover:text-white">
                  <cat.icon className="h-5 w-5 text-slate-600 transition-colors group-hover:text-white" />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base font-semibold text-slate-900">
                      {cat.title}
                    </h3>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500
                                     group-hover:bg-[#1F5F5B]/10 group-hover:text-[#1F5F5B] transition-colors">
                      {cat.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                    {cat.desc}
                  </p>
                </div>

                {/* Arrow */}
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition-all
                                         group-hover:text-[#1F5F5B] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY US — FEATURES GRID ========== */}
      <section className="border-t border-slate-200 bg-slate-50/60 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium tracking-widest uppercase text-[#1F5F5B]">
              Why City Connect
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Services, simplified.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-500">
              No clutter, no guesswork. Just verified professionals
              delivered to your doorstep.
            </p>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 gap-px bg-slate-200/70 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden border border-slate-200/70">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="group bg-white p-8 flex flex-col gap-4 transition-colors hover:bg-slate-50/80"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center group-hover:bg-[#1F5F5B]/10 transition-colors">
                  <f.icon className="w-5 h-5 text-slate-600 group-hover:text-[#1F5F5B] transition-colors" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STATS STRIP ========== */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 py-12 sm:py-14">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center sm:text-left flex-1"
              >
                <p className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-slate-500">{s.label}</p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex-shrink-0"
            >
              <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-[1fr_2fr] lg:items-start">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-medium tracking-widest uppercase text-[#1F5F5B]">
                How it works
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Three steps.<br />That&apos;s it.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-500 max-w-sm">
                We stripped away everything unnecessary so you can go
                from need to done in minutes.
              </p>
            </motion.div>

            <div className="space-y-0 divide-y divide-slate-200">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.12 }}
                  viewport={{ once: true }}
                  className="group flex items-start gap-6 py-8 first:pt-0 last:pb-0"
                >
                  <span className="text-4xl font-light text-slate-200 group-hover:text-[#1F5F5B] transition-colors tabular-nums sm:text-5xl">
                    {step.num}
                  </span>
                  <div className="pt-1.5 sm:pt-3">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}