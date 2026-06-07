"use client";

import { useState } from "react";
import { Clock, CheckCircle, GraduationCap, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Course } from "@/types";

interface BoardingPassProps {
  course: Course;
  onSelectCourse: (code: string) => void;
}

export function BoardingPass({ course, onSelectCourse }: BoardingPassProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleApplyClick = () => {
    setIsOpen(false);
    onSelectCourse(course.code);
  };

  return (
    <>
      {/* Boarding Pass Card */}
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={() => setIsOpen(true)}
        className="relative flex flex-col bg-sky-900/40 border border-sky-850 hover:border-amber-500/50 rounded-2xl shadow-lg cursor-pointer overflow-hidden group select-none"
      >
        {/* Pass Top Banner */}
        <div className="bg-gradient-to-r from-sky-900 to-sky-950 px-5 py-3 border-b border-sky-850 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-sm text-slate-100 tracking-wider">
              JET SET FLY
            </span>
            <span className="h-1 w-1 bg-amber-500 rounded-full animate-pulse-glow" />
          </div>
          <span className="font-mono text-xs text-amber-500 font-semibold tracking-widest bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            BOARDING PASS
          </span>
        </div>

        {/* Pass Content */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start gap-4 mb-4">
              <div>
                <span className="font-mono text-[10px] text-slate-400 tracking-widest uppercase">
                  COURSE FLIGHT
                </span>
                <h3 className="font-display font-bold text-2xl text-slate-100 group-hover:text-amber-500 transition-colors mt-0.5 leading-tight">
                  {course.name}
                </h3>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono text-[10px] text-slate-400 tracking-widest block uppercase">
                  GATE
                </span>
                <span className="font-mono text-lg font-bold text-amber-500">
                  {course.gate}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-300 line-clamp-3 mb-6 leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Details Grid */}
          <div className="border-t border-dashed border-sky-800/80 pt-4 mt-auto">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <span className="font-mono text-[9px] text-slate-400 tracking-widest block uppercase">
                  EST. DURATION
                </span>
                <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5 mt-0.5">
                  <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  {course.duration}
                </span>
              </div>
              <div>
                <span className="font-mono text-[9px] text-slate-400 tracking-widest block uppercase">
                  CLASS STATUS
                </span>
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Now Boarding
                </span>
              </div>
            </div>

            <button className="w-full py-2.5 rounded-xl bg-sky-950 border border-sky-800 hover:border-amber-500/40 text-xs font-semibold text-slate-200 group-hover:text-amber-500 hover:bg-sky-900/30 transition-all flex items-center justify-center gap-1.5 mt-2 shadow-inner">
              VIEW SYLLABUS & DETAILS
              <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Passenger Seat Stub Corner Cutouts */}
        <div className="absolute top-[68%] -left-3 h-6 w-6 rounded-full bg-sky-950 border border-sky-850" />
        <div className="absolute top-[68%] -right-3 h-6 w-6 rounded-full bg-sky-950 border border-sky-850" />
      </motion.div>

      {/* Details Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-sky-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-2xl bg-sky-900/90 border border-sky-800/80 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
            >
              {/* Header */}
              <div className="p-6 bg-gradient-to-r from-sky-900 to-sky-950 border-b border-sky-800 flex justify-between items-start shrink-0">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-amber-500 tracking-wider">
                      {course.gate}
                    </span>
                    <span className="text-slate-400 text-xs">•</span>
                    <span className="font-mono text-xs text-slate-300">
                      FLIGHT JSF-{course.code}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-2xl text-slate-100">
                    {course.name}
                  </h2>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg bg-sky-950 border border-sky-850 text-slate-400 hover:text-slate-100 hover:bg-sky-900 transition-colors focus:outline-none"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 overflow-y-auto space-y-6">
                <div>
                  <h4 className="font-mono text-[10px] text-amber-500 tracking-widest uppercase mb-2">
                    FLIGHT PLAN DESCRIPTION
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Syllabus Checklist */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] text-amber-500 tracking-widest uppercase border-b border-sky-800 pb-1.5">
                      CURRICULUM SYLLABUS
                    </h4>
                    <ul className="space-y-2.5">
                      {course.syllabus.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <CheckCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Highlights and Training Features */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] text-amber-500 tracking-widest uppercase border-b border-sky-800 pb-1.5">
                      TRAINING HIGHLIGHTS
                    </h4>
                    <ul className="space-y-2.5">
                      {course.features.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <GraduationCap className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Eligibility Criteria */}
                <div className="bg-sky-950/50 border border-sky-850 rounded-xl p-4">
                  <h4 className="font-mono text-[10px] text-amber-500 tracking-widest uppercase mb-1.5">
                    BOARDING PRE-REQUISITES (ELIGIBILITY)
                  </h4>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {course.eligibility}
                  </p>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-6 bg-sky-950/60 border-t border-sky-850 flex justify-between items-center gap-4 shrink-0">
                <div className="hidden sm:block">
                  <span className="font-mono text-[9px] text-slate-400 tracking-widest block uppercase">
                    ESTIMATED DEPARTURE
                  </span>
                  <span className="text-xs text-slate-300 font-medium">
                    Immediate Class Access
                  </span>
                </div>
                <button
                  onClick={handleApplyClick}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-sky-950 font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
                >
                  BOARD FLIGHT JOURNEY
                  <ChevronRight className="h-4 w-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
