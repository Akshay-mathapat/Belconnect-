"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Search, Sun, Moon, Monitor, Globe, ChevronDown } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslation, LOCALES } from "@/lib/i18n";
import { SITE_NAME, NAV_LINKS } from "@/constants/site";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { t, locale, setLocale } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const themeOptions = [
    { value: "light", icon: Sun, label: "Light" },
    { value: "dark", icon: Moon, label: "Dark" },
    { value: "system", icon: Monitor, label: "System" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass shadow-lg shadow-black/[0.03] dark:shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/25">
              <span className="text-sm font-bold text-white">C</span>
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-heading text-lg font-bold tracking-tight text-foreground">
              {SITE_NAME}
            </span>
          </a>

          {/* Center nav links — desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.i18nKey}
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
              >
                {t(link.i18nKey)}
              </a>
            ))}
          </div>

          {/* Right actions — desktop */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Search */}
            <button className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors" aria-label="Search">
              <Search className="h-4 w-4" />
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => { setLangOpen(!langOpen); setThemeOpen(false); }}
                className="flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span className="uppercase text-xs">{locale}</span>
                <ChevronDown className={`h-3 w-3 transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-44 rounded-xl border border-border bg-card p-1.5 shadow-xl"
                  >
                    {LOCALES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { setLocale(l.code); setLangOpen(false); }}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                          locale === l.code ? "bg-primary/10 text-primary font-medium" : "text-foreground hover:bg-muted"
                        }`}
                      >
                        <span>{l.nativeLabel}</span>
                        <span className="ml-auto text-xs text-muted-foreground">{l.code.toUpperCase()}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <div className="relative">
              <button
                onClick={() => { setThemeOpen(!themeOpen); setLangOpen(false); }}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                aria-label="Toggle theme"
              >
                {mounted && (
                  <>
                    {theme === "dark" ? <Moon className="h-4 w-4" /> : theme === "light" ? <Sun className="h-4 w-4" /> : <Monitor className="h-4 w-4" />}
                  </>
                )}
              </button>
              <AnimatePresence>
                {themeOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-36 rounded-xl border border-border bg-card p-1.5 shadow-xl"
                  >
                    {themeOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => { setTheme(opt.value); setThemeOpen(false); }}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                          theme === opt.value ? "bg-primary/10 text-primary font-medium" : "text-foreground hover:bg-muted"
                        }`}
                      >
                        <opt.icon className="h-4 w-4" />
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Login */}
            <a href="/login" className="px-3.5 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t("nav.login")}
            </a>

            {/* Get Started CTA */}
            <motion.a
              whileTap={{ scale: 0.97 }}
              href="/register"
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:brightness-110 transition-all"
            >
              {t("nav.getStarted")}
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-foreground hover:bg-muted/50 transition-colors lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </motion.header>

      {/* Spacer */}
      <div className="h-16" aria-hidden="true" />

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-16 z-40 bg-background/98 backdrop-blur-xl lg:hidden overflow-y-auto"
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="px-4 py-6 space-y-2"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.i18nKey}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-muted transition-colors"
                >
                  {t(link.i18nKey)}
                </a>
              ))}

              <div className="h-px bg-border my-4" />

              {/* Language selector mobile */}
              <p className="px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Language</p>
              <div className="grid grid-cols-2 gap-2 px-4">
                {LOCALES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLocale(l.code)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      locale === l.code ? "bg-primary/10 text-primary border border-primary/20" : "bg-muted text-foreground"
                    }`}
                  >
                    {l.nativeLabel}
                  </button>
                ))}
              </div>

              {/* Theme selector mobile */}
              <p className="px-4 pt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Theme</p>
              <div className="flex gap-2 px-4">
                {themeOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setTheme(opt.value)}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      theme === opt.value ? "bg-primary/10 text-primary border border-primary/20" : "bg-muted text-foreground"
                    }`}
                  >
                    <opt.icon className="h-4 w-4" />
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="h-px bg-border my-4" />

              <div className="space-y-2 px-4">
                <a href="/login" className="block w-full rounded-xl border border-border py-3 text-center text-sm font-semibold text-foreground hover:bg-muted transition-colors">
                  {t("nav.login")}
                </a>
                <a href="/register" className="block w-full rounded-xl bg-primary py-3 text-center text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25">
                  {t("nav.getStarted")}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}