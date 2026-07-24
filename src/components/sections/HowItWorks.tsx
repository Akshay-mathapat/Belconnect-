"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Wrench,
  Search,
  Building2,
  ShieldCheck,
  Plus,
} from "lucide-react";
import { HOW_IT_WORKS } from "@/constants/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const ROLE_ICONS = {
  Customer: Users,
  "Service Provider": Wrench,
  "Job Seeker": Search,
  Business: Building2,
  Admin: ShieldCheck,
} as const;

const PLATFORM_ROLES = [
  {
    role: "Customer",
    who: "Households & individuals needing local services",
    gets: "Find, compare, book, and pay verified providers nearby",
  },
  {
    role: "Service Provider",
    who: "Electricians, plumbers, tutors, cleaners & more",
    gets: "Get discovered, manage bookings, get paid reliably",
  },
  {
    role: "Job Seeker",
    who: "Individuals looking for local employment",
    gets: "Search, apply, and track applications in one place",
  },
  {
    role: "Business",
    who: "Local businesses wanting visibility",
    gets: "Create listings and reach nearby customers",
  },
  {
    role: "Admin",
    who: "City Connect trust & safety operations",
    gets: "Verify providers, moderate content, resolve disputes",
  },
];

export function HowItWorks() {
  const [openRole, setOpenRole] = useState<string | null>("Customer");

  return (
    <section className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
          — How it works
        </p>
        <h2 className="mt-4 max-w-xl font-heading text-[36px] tracking-[-0.01em] leading-[1.05] text-foreground sm:text-[52px]">
          From search to done, <span className="italic font-normal">in three steps</span>.
        </h2>

        {/* SIGNATURE: a literal connecting thread through the steps —
            plays on "City Connect" instead of a plain numbered grid.
            A horizontal line on desktop, vertical on mobile, with each
            step's number sitting as a filled node directly on the line. */}
        <div className="relative mt-20 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-3">
          <div
            aria-hidden
            className="absolute left-[15px] top-0 h-full w-px bg-border sm:left-0 sm:top-[15px] sm:h-px sm:w-full"
          />
          {HOW_IT_WORKS.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: EASE }}
              className="relative pl-11 sm:pl-0"
            >
              <span
                aria-hidden
                className="absolute left-0 top-0 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border bg-card font-mono text-[12px] text-foreground sm:static sm:mb-5 sm:flex"
              >
                {item.step}
              </span>
              <h3 className="font-heading text-[24px] tracking-[-0.01em] text-foreground sm:text-[26px]">
                {item.title}
              </h3>
              <p className="mt-3 max-w-[280px] text-[15px] leading-[1.7] text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Roles — accordion instead of a table. Each row expands to reveal
            the "who / what they get" split, avoiding the horizontal-scroll
            table on mobile and giving each role a bit more presence. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-24 sm:mt-28"
        >
          <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
            — Built for every role
          </p>
          <h3 className="mt-3 max-w-lg font-heading text-[26px] tracking-[-0.01em] leading-[1.1] text-foreground sm:text-[32px]">
            One account, <span className="italic font-normal">five ways to use it</span>.
          </h3>

          <div className="mt-10 divide-y divide-border border-y border-border">
            {PLATFORM_ROLES.map((r) => {
              const Icon = ROLE_ICONS[r.role as keyof typeof ROLE_ICONS];
              const isOpen = openRole === r.role;
              return (
                <div key={r.role}>
                  <button
                    onClick={() => setOpenRole(isOpen ? null : r.role)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors duration-300 ${
                        isOpen ? "text-foreground" : "text-muted-foreground"
                      }`}
                    />
                    <span className="flex-1 font-heading text-[16px] tracking-[-0.005em] text-foreground sm:text-[18px]">
                      {r.role}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="shrink-0 text-muted-foreground"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-4 pb-6 pl-8 sm:grid-cols-2 sm:gap-8">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                              Who they are
                            </p>
                            <p className="mt-2 text-[14px] leading-[1.6] text-muted-foreground">
                              {r.who}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                              What they get
                            </p>
                            <p className="mt-2 text-[14px] leading-[1.6] text-muted-foreground">
                              {r.gets}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}