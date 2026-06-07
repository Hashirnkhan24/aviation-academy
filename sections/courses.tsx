"use client";

import { motion, Variants } from "motion/react";
import { Plane, Award } from "lucide-react";
import { COURSES } from "@/lib/constants";
import { BoardingPass } from "@/components/aviation/boarding-pass";

interface CoursesProps {
  onSelectCourse: (code: string) => void;
}

export function Courses({ onSelectCourse }: CoursesProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="courses" className="py-24 bg-sky-950/90 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-[10px] tracking-widest uppercase font-bold">
            <Award className="h-4 w-4" />
            FLIGHT DECK CURRICULUM
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-50 tracking-tight leading-tight">
            DGCA Approved License Programs
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Select your professional aviation route. Our modular ground schools are custom engineered to ensure rapid licensing approvals.
          </p>
        </div>

        {/* Courses Boarding Pass Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {COURSES.map((course) => (
            <motion.div key={course.code} variants={itemVariants}>
              <BoardingPass course={course} onSelectCourse={onSelectCourse} />
            </motion.div>
          ))}
        </motion.div>

        {/* Small CTA Footer Banner */}
        <div className="mt-16 bg-sky-900/20 border border-sky-850 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-sky-950 border border-sky-850 flex items-center justify-center text-amber-500 shrink-0 shadow-inner">
              <Plane className="h-6 w-6 stroke-[2]" />
            </div>
            <div className="text-left">
              <h4 className="font-display font-bold text-slate-100 text-sm tracking-wide">
                Unsure which license path to register?
              </h4>
              <p className="text-xs text-slate-400">
                Book a consultation with our Chief Ground Instructor Capt. Shoeb Sheikh.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const contactSec = document.getElementById("contact");
              if (contactSec) contactSec.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-sky-950 border border-sky-850 hover:border-amber-500/50 hover:bg-sky-900/20 text-xs font-semibold text-slate-200 hover:text-amber-500 transition-colors uppercase whitespace-nowrap"
          >
            Schedule Briefing
          </button>
        </div>
      </div>
    </section>
  );
}
