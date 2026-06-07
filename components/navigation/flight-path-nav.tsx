"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { CONTACT_INFO } from "@/lib/constants";
import { MobileNav } from "./mobile-nav";

export interface NavPoint {
  id: string;
  label: string;
  code: string; // DEP, TAX, TKO, CRZ, ARR
  description: string;
}

export const NAV_POINTS: NavPoint[] = [
  { id: "hero", label: "Departure", code: "DEP", description: "Academy Intro" },
  { id: "journey", label: "Taxi", code: "TAX", description: "Flight Roadmap" },
  { id: "courses", label: "Takeoff", code: "TKO", description: "Our Courses" },
  { id: "instructor", label: "Cruise", code: "CRZ", description: "Mentors & Media" },
  { id: "contact", label: "Arrival", code: "ARR", description: "Get in Touch" },
];

export function FlightPathNav() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDesktop = useMediaQuery("(min-w: 1024px)");

  // Handle background opacity on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const observers = NAV_POINTS.map((point) => {
      const el = document.getElementById(point.id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(point.id);
          }
        },
        {
          rootMargin: "-40% 0px -50% 0px", // Triggers when section is in the middle of viewport
          threshold: 0,
        }
      );

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  // Calculate progress line percentage based on active section index
  const activeIndex = NAV_POINTS.findIndex((p) => p.id === activeSection);
  const progressPercent = (activeIndex / (NAV_POINTS.length - 1)) * 100;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-sky-950/90 backdrop-blur-xl border-b border-sky-900/60 shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand */}
          <button
            onClick={() => handleScrollTo("hero")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative h-10 w-10 overflow-hidden rounded-md bg-sky-900/40 p-1 border border-amber-500/20 group-hover:border-amber-500/50 transition-colors">
              <Image
                src="/images/logo.png"
                alt="Jet Set Fly Logo"
                fill
                className="object-contain p-0.5"
                sizes="40px"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display font-bold text-lg tracking-wider text-slate-50 flex items-center">
                JET SET FLY
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 ml-1 animate-pulse-glow" />
              </span>
              <span className="font-sans text-[10px] tracking-widest text-slate-400 uppercase -mt-0.5">
                Aviation Academy
              </span>
            </div>
          </button>

          {/* Desktop Navigation: Flight Path Dots */}
          {isDesktop && (
            <div className="flex items-center relative px-6 py-2 bg-sky-900/25 border border-sky-800/40 rounded-full max-w-lg w-full">
              {/* Progress Line Background */}
              <div className="absolute top-1/2 left-8 right-8 h-[2px] bg-sky-800/50 -translate-y-1/2" />
              
              {/* Active Progress Line */}
              <motion.div
                className="absolute top-1/2 left-8 h-[2px] bg-amber-500 -translate-y-1/2 origin-left"
                style={{ width: `calc(${progressPercent}% - 0.5rem)` }}
                layoutId="navProgress"
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              />

              {/* Waypoints */}
              <div className="relative flex justify-between w-full z-10">
                {NAV_POINTS.map((point, idx) => {
                  const isActive = point.id === activeSection;
                  const isPassed = idx < activeIndex;

                  return (
                    <button
                      key={point.id}
                      onClick={() => handleScrollTo(point.id)}
                      className="flex flex-col items-center group cursor-pointer focus:outline-none"
                    >
                      <div className="relative flex items-center justify-center">
                        {/* Dot Ring */}
                        {isActive && (
                          <motion.span
                            layoutId="activeDotRing"
                            className="absolute -inset-2 rounded-full border border-amber-500/50 animate-ping-slow"
                          />
                        )}
                        {/* Dot */}
                        <div
                          className={`h-4.5 w-4.5 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                            isActive
                              ? "bg-sky-950 border-amber-500 scale-110 shadow-glow"
                              : isPassed
                              ? "bg-amber-500 border-amber-500"
                              : "bg-sky-950 border-sky-700 group-hover:border-slate-400"
                          }`}
                        >
                          {isActive && (
                            <div className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                          )}
                        </div>
                      </div>

                      {/* Label and Code */}
                      <div className="absolute top-7 flex flex-col items-center opacity-0 group-hover:opacity-100 lg:group-hover:opacity-100 transition-opacity duration-200">
                        <span
                          className={`text-[10px] font-mono tracking-widest font-semibold ${
                            isActive ? "text-amber-500" : "text-slate-400"
                          }`}
                        >
                          {point.code}
                        </span>
                        <span className="text-[9px] text-slate-500 font-sans whitespace-nowrap">
                          {point.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Contact & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-sky-900/40 border border-sky-850 hover:bg-sky-900/70 hover:border-amber-500/30 transition-all duration-300 text-sm font-medium text-slate-200"
            >
              <Phone className="h-4 w-4 text-amber-500" />
              <span>{CONTACT_INFO.phone}</span>
            </a>

            {/* Mobile Hamburger Trigger */}
            {!isDesktop && (
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg bg-sky-900/30 border border-sky-800 text-slate-100 hover:bg-sky-900/60 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 text-amber-500" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && !isDesktop && (
          <MobileNav
            activeSection={activeSection}
            onClose={() => setIsMobileMenuOpen(false)}
            onNavigate={handleScrollTo}
          />
        )}
      </AnimatePresence>
    </>
  );
}
