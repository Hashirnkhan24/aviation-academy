"use client";

import Image from "next/image";
import { motion, Variants } from "motion/react";
import { ChevronRight, ArrowDown, ShieldCheck, Users, Percent } from "lucide-react";

export function Hero() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] sm:min-h-screen flex items-center justify-start overflow-hidden bg-sky-950"
    >
      {/* Background Image with Ken Burns animation */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, ease: "easeOut" }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/hero-bg.png"
            alt="Commercial Airplane Cockpit at Sunset"
            fill
            priority
            className="object-cover object-center brightness-[0.55]"
            sizes="100vw"
          />
        </motion.div>
        {/* Sleek luxury gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-sky-950 via-sky-950/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-950/80 via-sky-950/35 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pt-20 pb-16 sm:py-32 flex flex-col justify-between min-h-[85vh]">
        {/* Middle content alignment */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-6 max-w-3xl text-left mt-auto mb-auto"
        >
          {/* Eyebrow badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500"
          >
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="font-mono text-[10px] sm:text-xs font-bold tracking-widest uppercase">
              DGCA Ground School & Flight Advisory
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl text-slate-50 tracking-tight leading-[1.05] sm:leading-[1.1]"
          >
            Your Journey To The{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 block sm:inline">
              Flight Deck
            </span>{" "}
            Starts Here
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-slate-300 text-base sm:text-lg lg:text-xl max-w-xl font-sans leading-relaxed"
          >
            Master theoretical ground school training, clear licensing exams on the first attempt, and receive active airline captain mentorship.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={() => handleScrollTo("contact")}
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-sky-950 font-bold text-sm tracking-wider uppercase transition-all shadow-glow flex items-center justify-center gap-2 cursor-pointer"
            >
              BOOK COUNSELLING SESSION
              <ChevronRight className="h-4 w-4 stroke-[3]" />
            </button>
            <button
              onClick={() => handleScrollTo("courses")}
              className="px-6 py-3.5 rounded-xl bg-sky-900/25 border border-sky-800 hover:border-slate-400 hover:bg-sky-900/40 text-slate-100 text-sm font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              EXPLORE COURSES
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom trust factors and scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="border-t border-sky-900/40 pt-8 mt-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          {/* Stats Badges */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-sky-900/45 border border-sky-850 flex items-center justify-center text-amber-500 shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <span className="font-display font-bold text-slate-100 text-base leading-tight block">500+</span>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Mentored Pilots</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-sky-900/45 border border-sky-850 flex items-center justify-center text-amber-500 shrink-0">
                <Percent className="h-5 w-5" />
              </div>
              <div>
                <span className="font-display font-bold text-slate-100 text-base leading-tight block">98% First-Pass</span>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">DGCA Exam success</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-sky-900/45 border border-sky-850 flex items-center justify-center text-amber-500 shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="font-display font-bold text-slate-100 text-base leading-tight block">Active Flight Crew</span>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Captain Mentors</span>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={() => handleScrollTo("journey")}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none text-slate-400 hover:text-amber-500 transition-colors uppercase font-mono text-[10px] tracking-widest font-semibold"
          >
            <span>DISCOVER THE ROADMAP</span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ArrowDown className="h-4.5 w-4.5 group-hover:text-amber-500 transition-colors shrink-0" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
