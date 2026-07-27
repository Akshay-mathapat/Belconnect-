"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star, Users, Calendar, TrendingUp } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

/* Floating dashboard card component */
function DashCard({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 + delay }}
      className={`rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-4 shadow-lg ${className || ""}`}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 grid-dots opacity-30 dark:opacity-10" />

      {/* Animated glow orbs */}
      <div className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-primary/20 blur-[100px] animate-pulse-soft" />
      <div className="absolute bottom-20 right-[10%] w-64 h-64 rounded-full bg-accent/15 blur-[100px] animate-pulse-soft" style={{ animationDelay: "1.5s" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="max-w-xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary">{t("hero.badge")}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6"
            >
              {t("hero.title")}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md"
            >
              {t("hero.subtitle")}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-shadow"
              >
                {t("hero.bookService")}
                <ArrowRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#providers"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
              >
                {t("hero.becomeProvider")}
              </motion.a>
            </motion.div>
          </div>

          {/* Right: Interactive Dashboard Illustration */}
          <div className="hidden lg:block relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main dashboard card */}
              <DashCard className="absolute top-4 left-4 right-12 z-10" delay={0}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Live Bookings</span>
                  <span className="flex items-center gap-1 text-xs font-bold text-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    Live
                  </span>
                </div>
                <div className="space-y-2.5">
                  {[
                    { service: "AC Repair", customer: "Priya S.", time: "2 min ago", status: "Confirmed" },
                    { service: "Plumbing", customer: "Rahul K.", time: "5 min ago", status: "In Progress" },
                    { service: "Cleaning", customer: "Anita D.", time: "8 min ago", status: "Completed" },
                  ].map((booking, i) => (
                    <motion.div
                      key={booking.service}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.15 }}
                      className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2"
                    >
                      <div>
                        <p className="text-xs font-semibold text-foreground">{booking.service}</p>
                        <p className="text-[10px] text-muted-foreground">{booking.customer} · {booking.time}</p>
                      </div>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        booking.status === "Confirmed" ? "bg-primary/10 text-primary" :
                        booking.status === "In Progress" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" :
                        "bg-accent/10 text-accent"
                      }`}>
                        {booking.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </DashCard>

              {/* Floating stats cards */}
              <DashCard className="absolute bottom-24 left-0 w-40 z-20 animate-float" delay={0.2}>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                    <Star className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground leading-none">4.8</p>
                    <p className="text-[10px] text-muted-foreground">Avg Rating</p>
                  </div>
                </div>
              </DashCard>

              <DashCard className="absolute bottom-8 right-4 w-44 z-20 animate-float" delay={0.4} >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10">
                    <Users className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground leading-none">500+</p>
                    <p className="text-[10px] text-muted-foreground">Active Pros</p>
                  </div>
                </div>
              </DashCard>

              <DashCard className="absolute top-4 right-0 w-36 z-20 animate-float" delay={0.3}>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10">
                    <Calendar className="h-4 w-4 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground leading-none">127</p>
                    <p className="text-[10px] text-muted-foreground">Today</p>
                  </div>
                </div>
              </DashCard>

              {/* Growth chart card */}
              <DashCard className="absolute bottom-28 right-0 w-48 z-10" delay={0.5}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-semibold text-muted-foreground">Growth</span>
                  <TrendingUp className="h-3 w-3 text-accent" />
                </div>
                <div className="flex items-end gap-1 h-12">
                  {[30, 45, 35, 55, 40, 65, 50, 70, 60, 80, 75, 90].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 1.2 + i * 0.05, duration: 0.4 }}
                      className="flex-1 rounded-sm bg-primary/20"
                      style={{ minHeight: 2 }}
                    />
                  ))}
                </div>
              </DashCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}