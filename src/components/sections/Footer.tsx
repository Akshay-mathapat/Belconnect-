"use client";

import Link from "next/link";
import { MapPin, Mail, Phone, ArrowUp } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-[#DCE8E6] bg-[#F7FBFA]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Main Grid */}
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1F5F5B]">
              City<span className="font-semibold">Connect</span>
            </h2>

            <p className="mt-5 max-w-sm text-[15px] leading-7 text-slate-500">
              Connecting customers with verified professionals, trusted
              businesses and local opportunities across India.
            </p>

            <div className="mt-8 flex items-center gap-3">
              {[FaFacebook, FaInstagram, FaLinkedin, FaXTwitter].map(
                (Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE8E6] bg-white text-slate-500 transition-all duration-300 hover:-translate-y-1 hover:border-[#1F5F5B] hover:bg-[#1F5F5B] hover:text-white"
                  >
                    <Icon size={17} />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#1F5F5B]">
              Services
            </h3>

            <div className="flex flex-col gap-3 text-[15px] text-slate-500">
              {[
                "Home Services",
                "Salon & Spa",
                "Electrician",
                "Plumbing",
                "Cleaning",
                "Painting",
              ].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="transition-all duration-300 hover:translate-x-1 hover:text-[#1F5F5B]"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#1F5F5B]">
              Company
            </h3>

            <div className="flex flex-col gap-3 text-[15px] text-slate-500">
              {[
                "About",
                "Careers",
                "Privacy Policy",
                "Terms",
                "Help Center",
                "Blogs",
              ].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="transition-all duration-300 hover:translate-x-1 hover:text-[#1F5F5B]"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#1F5F5B]">
              Contact
            </h3>

            <div className="space-y-5 text-[15px] text-slate-500">
              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-1 flex-shrink-0 text-[#1F5F5B]"
                />
                <span>Belagavi, Karnataka, India</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  size={17}
                  className="mt-1 flex-shrink-0 text-[#1F5F5B]"
                />
                <span>+91 XXXXX XXXXX</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={17}
                  className="mt-1 flex-shrink-0 text-[#1F5F5B]"
                />
                <span>support@cityconnect.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-[#DCE8E6] pt-8 md:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} CityConnect. All rights reserved.
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE8E6] bg-white text-[#1F5F5B] transition-all duration-300 hover:-translate-y-1 hover:border-[#1F5F5B] hover:bg-[#1F5F5B] hover:text-white"
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
}