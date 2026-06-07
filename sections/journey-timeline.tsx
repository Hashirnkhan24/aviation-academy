"use client";

import { motion, Variants } from "motion/react";
import { Compass, CheckCircle2, ChevronRight, Play } from "lucide-react";
import { TIMELINE_STEPS } from "@/lib/constants";

export function JourneyTimeline() {
  const lineVariants: Variants = {
    hidden: { scaleY: 0 },
    show: {
      scaleY: 1,
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  return (
    <section id="journey" className="py-24 bg-sky-950 relative overflow-hidden">
      {/* Decorative runway vector line background */}
      <div className="absolute top-0 bottom-0 left-[23px] md:left-1/2 w-[2px] bg-sky-900/40 -translate-x-[1px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-[10px] tracking-widest uppercase font-bold">
            <Compass className="h-4 w-4 animate-spin-slow" />
            FLIGHT DECK ROADMAP
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-50 tracking-tight leading-tight">
            The Student Pilot Flight Journey
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Every professional airline captain begins at the same threshold. Map out your path from eligibility checks to active airline officer.
          </p>
        </div>

        {/* Timeline Grid layout */}
        <div className="relative">
          {/* Animated drawing line on scroll viewport */}
          <motion.div
            variants={lineVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="absolute top-0 bottom-0 left-[23px] md:left-1/2 w-[2px] bg-gradient-to-b from-amber-500 via-amber-500/50 to-transparent -translate-x-[1px] origin-top pointer-events-none"
          />

          <div className="space-y-12">
            {TIMELINE_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const isActive = step.status === "active";
              const isCompleted = step.status === "completed";

              return (
                <div
                  key={step.step}
                  className={`flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  } relative w-full`}
                >
                  {/* Waypoint Dot */}
                  <div className="absolute left-[24px] md:left-1/2 -translate-x-[12px] md:-translate-x-3.5 z-20">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
                      className={`h-6 w-6 rounded-full border-4 flex items-center justify-center transition-all ${
                        isActive
                          ? "bg-sky-950 border-amber-500 shadow-glow scale-110"
                          : isCompleted
                          ? "bg-amber-500 border-amber-500"
                          : "bg-sky-950 border-sky-800"
                      }`}
                    >
                      {isActive && (
                        <div className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping-slow" />
                      )}
                    </motion.div>
                  </div>

                  {/* Card wrapper */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ type: "spring", stiffness: 80, damping: 15 }}
                      className={`p-6 rounded-2xl bg-sky-900/20 border transition-all duration-300 relative group select-none ${
                        isActive
                          ? "border-amber-500/50 bg-sky-900/35 shadow-glow"
                          : "border-sky-850 hover:border-sky-800"
                      }`}
                    >
                      {/* Passenger Stub cutouts (Thematic boarding pass aesthetic) */}
                      <div className="absolute top-1/2 -left-3 h-5 w-5 rounded-full bg-sky-950 border border-sky-850 group-hover:border-sky-800 transition-colors -translate-y-1/2 hidden md:block" />
                      <div className="absolute top-1/2 -right-3 h-5 w-5 rounded-full bg-sky-950 border border-sky-850 group-hover:border-sky-800 transition-colors -translate-y-1/2 hidden md:block" />

                      {/* Content Card layout */}
                      <div className="flex flex-col justify-between h-full space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-mono text-[9px] text-amber-500 font-bold tracking-widest uppercase">
                              FLIGHT STATUS: {step.subtitle}
                            </span>
                            <h3 className="font-display font-bold text-lg text-slate-100 group-hover:text-amber-500 transition-colors mt-0.5">
                              {step.title}
                            </h3>
                          </div>
                          <span className="font-mono text-3xl font-bold text-sky-800/60 group-hover:text-amber-500/20 transition-colors leading-none shrink-0 pl-4">
                            0{step.step}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {step.description}
                        </p>

                        <div className="border-t border-sky-850/50 pt-3 flex justify-between items-center text-[10px] font-mono">
                          {isCompleted ? (
                            <span className="text-emerald-400 font-semibold flex items-center gap-1">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              CLEARED FOR TRANSIT
                            </span>
                          ) : isActive ? (
                            <span className="text-amber-500 font-semibold flex items-center gap-1">
                              <Play className="h-3 w-3 fill-amber-500 animate-pulse" />
                              CURRENT TRANSIT PHASE
                            </span>
                          ) : (
                            <span className="text-slate-500 font-semibold">
                              SCHEDULED DEPARTURE
                            </span>
                          )}

                          <button
                            onClick={() => {
                              const contactSec = document.getElementById("contact");
                              if (contactSec) contactSec.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="text-slate-400 hover:text-amber-500 flex items-center gap-0.5 transition-colors font-semibold group-hover:underline"
                          >
                            INQUIRE
                            <ChevronRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
