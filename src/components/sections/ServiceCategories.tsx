"use client";

import { motion } from "framer-motion";
import { Zap, Droplets, Sparkles, Bug, Wind, PaintBucket, Scissors, Hammer, Clock } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import { SERVICE_CATEGORIES } from "@/constants/site";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap, Droplets, Sparkles, Bug, Wind, PaintBucket, Scissors, Hammer,
};

export function ServiceCategories() {
  const { t } = useTranslation();

  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">
            {t("services.label")}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            {t("services.title")}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-lg">
            {t("services.subtitle")}
          </p>
        </motion.div>

        {/* Card Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {SERVICE_CATEGORIES.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Zap;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                viewport={{ once: true, margin: "-30px" }}
                className="group cursor-pointer rounded-2xl border border-border bg-card p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-primary/[0.04] hover:border-primary/20"
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  <Icon className={`h-5 w-5 ${cat.iconColor}`} />
                </div>

                {/* Name */}
                <h3 className="font-semibold text-foreground text-sm sm:text-base mb-2 group-hover:text-primary transition-colors">
                  {t(cat.i18nKey)}
                </h3>

                {/* Price */}
                <p className="text-xs text-muted-foreground mb-1">
                  {t("services.from")} <span className="font-semibold text-foreground">{cat.price}</span>
                </p>

                {/* Arrival */}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{cat.arrival} {t("services.arrival")}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
