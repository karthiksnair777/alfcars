"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaBars, FaTimes, FaPhone } from "react-icons/fa";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "Inventory", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock scroll when drawer is open (mobile)
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 border-b border-zinc-300 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8 md:py-4">
          {/* LOGO */}
          <a href="#hero" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-zinc-300 bg-white">
              <Image
                src="/alf_logo.png"
                alt="ALF Cars logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="hidden flex-col leading-tight sm:flex">
              <span
                className={`text-sm font-semibold tracking-[0.22em] uppercase ${
                  scrolled ? "text-black" : "text-white"
                }`}
              >
                ALF CARS
              </span>
              <span
                className={`text-[11px] ${
                  scrolled ? "text-zinc-600" : "text-white/70"
                }`}
              >
                Pre-owned Luxury Garage
              </span>
            </div>
          </a>

          {/* DESKTOP NAV */}
          <nav className="hidden flex-1 items-center justify-center gap-6 md:flex">
            {navItems.map((item, i) => (
              <div key={item.href} className="flex items-center gap-6">
                <a
                  href={item.href}
                  className={`group relative text-xs font-medium uppercase tracking-[0.22em] transition ${
                    scrolled
                      ? "text-black hover:text-zinc-700"
                      : "text-white hover:text-white/70"
                  }`}
                >
                  {item.label}
                  <span
                    className={`pointer-events-none absolute -bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-200 ${
                      scrolled ? "bg-black" : "bg-white"
                    } group-hover:scale-x-100`}
                  />
                </a>

                {i !== navItems.length - 1 && (
                  <span
                    className={`text-sm ${
                      scrolled ? "text-zinc-400" : "text-white/60"
                    }`}
                  >
                    |
                  </span>
                )}
              </div>
            ))}
          </nav>

          {/* DESKTOP CTA BUTTONS */}
          <div className="hidden items-center gap-4 md:flex">
            {/* Call Button */}
            <a
              href="tel:+911234567890"
              className={`items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition md:inline-flex ${
                scrolled
                  ? "border-zinc-400 bg-white text-black hover:bg-black hover:text-white"
                  : "border-white bg-transparent text-white hover:bg-white hover:text-black"
              }`}
            >
              <FaPhone className="text-xs" />
              Call us
            </a>

            {/* Desktop Hamburger (opens drawer) */}
            <button
              onClick={() => setOpen(true)}
              className={`rounded-full border p-2 text-lg transition ${
                scrolled
                  ? "border-zinc-400 bg-white text-black hover:bg-black hover:text-white"
                  : "border-white bg-transparent text-white hover:bg-white hover:text-black"
              }`}
            >
              <FaBars />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FLOATING HAMBURGER (only when drawer is closed) */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className={`fixed right-4 top-4 z-50 rounded-full border p-2 text-xl shadow-sm md:hidden ${
            scrolled
              ? "border-zinc-300 bg-white text-black"
              : "border-white bg-white/20 backdrop-blur text-white"
          }`}
          aria-label="Open menu"
        >
          <FaBars />
        </button>
      )}

      {/* DRAWER OVERLAY */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-end bg-black/40 backdrop-blur-lg">
          {/* DRAWER PANEL */}
          <div className="relative h-full w-[78%] max-w-xs border-l border-zinc-200 bg-white p-6">
            {/* Close button */}
            <button
              className="absolute right-5 top-5 rounded-full border border-zinc-300 bg-white p-2 text-xl text-black"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <FaTimes />
            </button>

            <div className="mt-12 mb-8">
              <p className="text-[11px] font-medium tracking-[0.22em] text-zinc-600 uppercase">
                ALF CARS
              </p>
            </div>

            <nav className="flex flex-col gap-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium tracking-wide text-black"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 border-t border-zinc-200 pt-6 space-y-3">
              <a
                href="tel:+911234567890"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-black"
              >
                <FaPhone className="text-sm" />
                Call us
              </a>

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white"
              >
                Book a visit
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
