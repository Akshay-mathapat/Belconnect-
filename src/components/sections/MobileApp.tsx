"use client";

import { motion } from "framer-motion";
import { Smartphone, MapPin, CreditCard, History, ArrowRight } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const features = [
  { icon: Smartphone, key: "app.instantBooking" },
  { icon: MapPin, key: "app.realTimeTracking" },
  { icon: CreditCard, key: "app.digitalPayments" },
  { icon: History, key: "app.serviceHistory" },
];

export function MobileApp() {
  const { t } = useTranslation();

  return (
    <section className="py-20 sm:py-28 bg-muted/30 dark:bg-muted/10 relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Phone frame */}
              <div className="w-64 h-[520px] rounded-[2.5rem] border-[3px] border-foreground/10 bg-card shadow-2xl overflow-hidden">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-foreground/10 rounded-b-2xl z-10" />

                {/* Screen content */}
                <div className="h-full pt-8 pb-4 px-4 flex flex-col">
                  {/* Status bar */}
                  <div className="flex items-center justify-between mb-6 px-2">
                    <span className="text-[10px] font-semibold text-muted-foreground">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 rounded-sm bg-foreground/20" />
                      <div className="w-4 h-2 rounded-sm bg-foreground/20" />
                    </div>
                  </div>

                  {/* App header */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-foreground">CityConnect</h3>
                    <p className="text-[10px] text-muted-foreground">📍 Belagavi</p>
                  </div>

                  {/* Search bar */}
                  <div className="rounded-xl bg-muted/60 px-3 py-2.5 mb-4">
                    <p className="text-[10px] text-muted-foreground">Search for services...</p>
                  </div>

                  {/* Service chips */}
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    {["⚡", "🔧", "🧹", "❄️"].map((emoji, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-sm">{emoji}</div>
                        <span className="text-[8px] text-muted-foreground">Service</span>
                      </div>
                    ))}
                  </div>

                  {/* Active booking card */}
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-primary">Active Booking</span>
                      <span className="text-[8px] bg-accent/10 text-accent px-1.5 py-0.5 rounded-full font-medium">En Route</span>
                    </div>
                    <p className="text-[10px] text-foreground font-medium">AC Repair Service</p>
                    <p className="text-[8px] text-muted-foreground">Arriving in 12 mins</p>
                  </div>

                  {/* Rating card */}
                  <div className="rounded-xl border border-border bg-card p-3 mt-auto">
                    <p className="text-[10px] text-muted-foreground mb-1">Rate your experience</p>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <div key={s} className="w-5 h-5 rounded bg-amber-400/20 flex items-center justify-center text-[8px]">⭐</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -right-4 top-20 rounded-xl border border-border bg-card p-3 shadow-xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                    <MapPin className="h-3 w-3 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-foreground">Live Tracking</p>
                    <p className="text-[8px] text-muted-foreground">2.3 km away</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">
                {t("app.label")}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
                {t("app.title")}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
                {t("app.subtitle")}
              </p>
            </motion.div>

            {/* Feature list */}
            <div className="space-y-4 mb-8">
              {features.map((f, i) => (
                <motion.div
                  key={f.key}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <f.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{t(f.key)}</span>
                </motion.div>
              ))}
            </div>

            {/* Store buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-3"
            >
              <a href="#" className="inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-semibold text-background hover:opacity-90 transition-opacity">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-1.707l2.108 1.22a1 1 0 010 1.56l-2.108 1.22-2.535-2.5 2.535-2.5zM5.864 2.658L16.801 8.99l-2.302 2.302L5.864 2.658z"/></svg>
                {t("app.playStore")}
              </a>
              <a href="#" className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                {t("app.appStore")}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
