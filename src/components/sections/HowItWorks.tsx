"use client";

import { motion } from "framer-motion";
import { Search, Clock, CheckCircle2, ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Choose a Service",
    desc: "Browse categories or search for the service you need",
    icon: Search,
  },
  {
    step: "02",
    title: "Book a Time Slot",
    desc: "Pick a convenient date and time that works for you",
    icon: Clock,
  },
  {
    step: "03",
    title: "Get it Done",
    desc: "Verified professional arrives at your door, on time",
    icon: CheckCircle2,
  },
];

export function HowItWorks() {
  return (
    <section className="py-10 sm:py-14 md:py-20 bg-muted/30 dark:bg-gray-900/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            How CityConnect works
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-lg mx-auto">
            Get things done in 3 simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="text-center relative"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-5 rounded-2xl bg-primary/10 flex items-center justify-center">
                <item.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
              </div>
              <div className="text-[10px] font-bold text-primary tracking-widest uppercase mb-2">
                Step {item.step}
              </div>
              <h3 className="font-bold text-base sm:text-lg text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>

              {/* Connector line */}
              {idx < 2 && (
                <div className="hidden md:block absolute top-8 -right-4 w-8">
                  <ChevronRight className="w-6 h-6 text-border" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}