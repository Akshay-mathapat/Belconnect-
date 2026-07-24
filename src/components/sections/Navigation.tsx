"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Briefcase,
  Building2,
  UserCog,
  User,
  Search,
} from "lucide-react";

const NAV_ITEMS = [
  { title: "Home", href: "/" },
  { title: "Services", href: "#services" },
  { title: "About", href: "#about" },
  { title: "Contact", href: "#contact" },
];

const SEARCH_ITEMS = [
  "Electrician",
  "Plumber",
  "Home Cleaning",
  "Salon at Home",
  "AC Repair",
  "Carpenter",
  "Painter",
  "RO Service",
  "Bathroom Cleaning",
  "Pest Control",
  "Appliance Repair",
  "Packers & Movers",
];

const REGISTER_OPTIONS = [
  {
    title: "Customer",
    icon: User,
    href: "/register/customer",
    desc: "Book trusted local services",
  },
  {
    title: "Service Provider",
    icon: UserCog,
    href: "/register/provider",
    desc: "Offer professional services",
  },
  {
    title: "Business",
    icon: Building2,
    href: "/register/business",
    desc: "Hire professionals & post jobs",
  },
  {
    title: "Job Seeker",
    icon: Briefcase,
    href: "/register/jobseeker",
    desc: "Apply for nearby opportunities",
  },
];

function AnimatedSearch() {
  const [value, setValue] = useState("");
  const [index, setIndex] = useState(0);

  useState(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SEARCH_ITEMS.length);
    }, 2200);

    return () => clearInterval(timer);
  });

  return (
    <div className="group relative flex h-11 w-full items-center rounded-xl border border-gray-200 bg-[#FAFAFA] px-4 transition-all duration-300 focus-within:border-[#1F5F5B] focus-within:shadow-md">

      <Search
        size={18}
        className="mr-3 text-gray-400 group-focus-within:text-[#1F5F5B]"
      />

      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-full w-full bg-transparent text-sm text-gray-800 outline-none placeholder-transparent"
      />

      {value === "" && (
        <div className="pointer-events-none absolute left-11 right-4 flex items-center overflow-hidden whitespace-nowrap text-sm text-gray-500">

          <span>Search for&nbsp;</span>

          <AnimatePresence mode="wait">
            <motion.span
              key={SEARCH_ITEMS[index]}
              initial={{
                y: 18,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{
                y: -18,
                opacity: 0,
              }}
              transition={{
                duration: 0.35,
              }}
              className="font-semibold text-[#1F5F5B]"
            >
              {SEARCH_ITEMS[index]}
            </motion.span>
          </AnimatePresence>

        </div>
      )}
    </div>
  );
}

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAFA]/70 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-4">
        <nav className="flex items-center justify-between rounded-full border border-gray-200 bg-white px-7 py-4 shadow-lg">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1F5F5B] to-[#2C8A84] text-lg font-bold text-white shadow-lg">
              C
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                City
                <span className="text-[#1F5F5B]">Connect</span>
              </h2>

              <p className="text-xs text-gray-500">
                Connecting People & Services
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-8">

  {NAV_ITEMS.map((item) => (
    <a
      key={item.title}
      href={item.href}
      className="text-sm font-semibold text-gray-700 hover:text-[#1F5F5B] transition"
    >
      {item.title}
    </a>
  ))}

  <div className="w-[340px]">
    <AnimatedSearch />
  </div>

</div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center gap-3">

            <div className="relative">

              <button
                onClick={() => setRegisterOpen(!registerOpen)}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1F5F5B] to-[#2D8A84] px-5 py-3 text-sm font-semibold text-white shadow-lg"
              >
                Register

                <ChevronDown
                  size={18}
                  className={`transition-transform ${
                    registerOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {registerOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-72 rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl"
                  >
                    {REGISTER_OPTIONS.map((item) => (
                      <a
                        key={item.title}
                        href={item.href}
                        onClick={() => setRegisterOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-[#F5FBFA] transition"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F5F3]">
                          <item.icon
                            className="text-[#1F5F5B]"
                            size={18}
                          />
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold">
                            {item.title}
                          </h4>

                          <p className="text-[11px] text-gray-500">
                            {item.desc}
                          </p>
                        </div>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            <a
              href="/login"
              className="rounded-xl border border-[#1F5F5B] px-5 py-3 text-sm font-semibold text-[#1F5F5B] hover:bg-[#1F5F5B] hover:text-white transition"
            >
              Login
            </a>

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-xl bg-gray-100 p-2 lg:hidden"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="mt-3 rounded-3xl border bg-white p-6 shadow-xl lg:hidden"
            >
              <div className="space-y-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 hover:bg-gray-100"
                  >
                    {item.title}
                  </a>
                ))}
              </div>

              <div className="mt-6 border-t pt-5">

                <p className="mb-3 font-semibold">
                  Register As
                </p>

                <div className="space-y-2">
                  {REGISTER_OPTIONS.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="flex items-center gap-3 rounded-xl border p-3 hover:bg-[#F5FBFA]"
                    >
                      <item.icon
                        className="text-[#1F5F5B]"
                        size={20}
                      />

                      <div>
                        <h4 className="font-medium">
                          {item.title}
                        </h4>

                        <p className="text-xs text-gray-500">
                          {item.desc}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                <a
                  href="/login"
                  className="mt-5 block rounded-xl bg-[#1F5F5B] py-3 text-center font-semibold text-white"
                >
                  Login
                </a>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </header>
  );
}