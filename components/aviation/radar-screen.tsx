"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Target, ShieldCheck, Activity } from "lucide-react";

interface Blip {
  id: string;
  name: string;
  code: string;
  x: number; // SVG center relative x
  y: number; // SVG center relative y
  difficulty: string;
  duration: string;
  format: string;
  nextBatch: string;
}

const RADAR_BLIPS: Blip[] = [
  {
    id: "CPL",
    name: "Commercial Pilot License (CPL) Prep",
    code: "CPL MODULE",
    x: 120,
    y: 130,
    difficulty: "Beginner to Advanced",
    duration: "12 - 18 Months",
    format: "Hybrid Ground School",
    nextBatch: "Enrolling Now",
  },
  {
    id: "ATPL",
    name: "Airline Transport Pilot License (ATPL) Prep",
    code: "ATPL MODULE",
    x: 270,
    y: 110,
    difficulty: "Advanced Theory",
    duration: "6 Months",
    format: "Flexible Batches",
    nextBatch: "June 15 Batch",
  },
  {
    id: "TYP",
    name: "A320 / B737 Type Rating Prep",
    code: "TYPE RATING",
    x: 290,
    y: 280,
    difficulty: "Specialized Systems",
    duration: "2 - 3 Months",
    format: "Systems + Sim Drills",
    nextBatch: "July 01 Batch",
  },
  {
    id: "PREP",
    name: "Airline Entrance & Interview Prep",
    code: "AIRLINE PREP",
    x: 110,
    y: 260,
    difficulty: "Fast-Track Polish",
    duration: "1 Month",
    format: "Mocks + CRM Seminars",
    nextBatch: "Immediate Start",
  },
];

export function RadarScreen() {
  const [activeBlip, setActiveBlip] = useState<Blip | null>(RADAR_BLIPS[0]);
  const [hoveredBlip, setHoveredBlip] = useState<Blip | null>(null);

  const currentDisplayBlip = hoveredBlip || activeBlip;

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-10 bg-sky-900/10 border border-sky-850 p-6 sm:p-8 rounded-3xl backdrop-blur-md max-w-5xl mx-auto w-full">
      {/* Radar Graphic Column */}
      <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square bg-black/60 rounded-full border border-emerald-500/30 overflow-hidden shadow-[inset_0_0_30px_rgba(16,185,129,0.1)] flex items-center justify-center">
        {/* Sweeper Line */}
        <div className="absolute inset-0 origin-center animate-sweep z-10 pointer-events-none">
          <div className="w-1/2 h-full bg-gradient-to-r from-emerald-500/15 to-transparent border-r-2 border-emerald-500/60 origin-right" />
        </div>

        {/* Concentric rings (SVG) */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full text-emerald-500/20 pointer-events-none"
        >
          {/* Inner ring */}
          <circle cx="200" cy="200" r="60" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4,4" />
          {/* Middle ring */}
          <circle cx="200" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="1" />
          {/* Outer ring */}
          <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1" />

          {/* Crosshairs */}
          <line x1="20" y1="200" x2="380" y2="200" stroke="currentColor" strokeWidth="1" />
          <line x1="200" y1="20" x2="200" y2="380" stroke="currentColor" strokeWidth="1" />

          {/* Radar ticks */}
          <line x1="200" y1="20" x2="200" y2="28" stroke="currentColor" strokeWidth="2" />
          <line x1="200" y1="380" x2="200" y2="372" stroke="currentColor" strokeWidth="2" />
          <line x1="20" y1="200" x2="28" y2="200" stroke="currentColor" strokeWidth="2" />
          <line x1="380" y1="200" x2="372" y2="200" stroke="currentColor" strokeWidth="2" />
        </svg>

        {/* Interactive Blips */}
        {RADAR_BLIPS.map((blip) => {
          const isActive = activeBlip?.id === blip.id;
          const isHovered = hoveredBlip?.id === blip.id;

          return (
            <button
              key={blip.id}
              onClick={() => setActiveBlip(blip)}
              onMouseEnter={() => setHoveredBlip(blip)}
              onMouseLeave={() => setHoveredBlip(null)}
              className="absolute z-20 focus:outline-none group"
              style={{ left: `${blip.x}px`, top: `${blip.y}px` }}
            >
              {/* Blip Glow */}
              <span className={`absolute -inset-3.5 rounded-full border transition-all duration-300 ${
                isActive || isHovered
                  ? "border-emerald-500/40 bg-emerald-500/10 scale-125"
                  : "border-transparent"
              }`} />

              {/* Blip Ping Dot */}
              <div className={`h-3.5 w-3.5 rounded-full border border-black shadow-[0_0_10px_currentColor] transition-all duration-300 ${
                isActive
                  ? "bg-emerald-400 text-emerald-400 scale-110"
                  : isHovered
                  ? "bg-emerald-300 text-emerald-300"
                  : "bg-emerald-600/70 text-emerald-600 animate-pulse"
              }`} />

              {/* Label */}
              <span className="absolute left-5 -top-1 bg-black/80 border border-emerald-500/25 rounded px-1.5 py-0.5 text-[9px] font-mono text-emerald-400 opacity-60 group-hover:opacity-100 group-focus:opacity-100 transition-opacity whitespace-nowrap">
                {blip.code}
              </span>
            </button>
          );
        })}

        {/* Radar Sweep Monospace Label */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black/60 border border-emerald-500/30 px-3 py-1 rounded text-[10px] font-mono text-emerald-400 uppercase tracking-widest pointer-events-none select-none">
          RADAR SCAN ACTIVE
        </div>
      </div>

      {/* Target Read-Out Column */}
      <div className="flex-1 w-full bg-black/50 border border-sky-850 rounded-2xl p-6 font-mono text-xs text-slate-300 flex flex-col justify-between min-h-[340px]">
        {/* Panel Header */}
        <div className="flex justify-between items-center border-b border-sky-850 pb-3 mb-4">
          <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Compass className="h-4.5 w-4.5 text-amber-500 animate-spin-slow" />
            COURSE DETAILS SCANNER
          </span>
          <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 uppercase tracking-wider">
            AUTO-SCAN
          </span>
        </div>

        {/* Dynamic Scan Panel */}
        <AnimatePresence mode="wait">
          {currentDisplayBlip ? (
            <motion.div
              key={currentDisplayBlip.id}
              initial={{ opacity: 0, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -5 }}
              className="space-y-4 flex-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <Target className="h-4.5 w-4.5 animate-pulse" />
                  <span className="font-semibold text-sm tracking-wider uppercase">
                    ACTIVE SELECTION: {currentDisplayBlip.code}
                  </span>
                </div>
                <h3 className="text-slate-100 text-lg font-display font-bold font-sans tracking-wide leading-tight">
                  {currentDisplayBlip.name}
                </h3>
              </div>

              {/* Monospace Specs Grid */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 bg-sky-950/40 p-4 border border-sky-850/60 rounded-xl">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">DIFFICULTY</span>
                  <span className="text-slate-200 text-sm font-semibold">{currentDisplayBlip.difficulty}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">EST. DURATION</span>
                  <span className="text-slate-200 text-sm font-semibold">{currentDisplayBlip.duration}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">CLASS FORMAT</span>
                  <span className="text-slate-200 text-sm font-semibold">{currentDisplayBlip.format}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">NEXT BATCH</span>
                  <span className="text-emerald-400 text-sm font-semibold flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5 animate-pulse" />
                    {currentDisplayBlip.nextBatch}
                  </span>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 leading-relaxed bg-sky-950/20 p-2.5 rounded border border-sky-900/30">
                <span className="text-amber-500">INSTRUCTOR NOTE:</span> Hover or click radar targets to scan basic stats. Select "View Syllabus" on the course cards above to read the curriculum checklists and prerequisites.
              </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
              <ShieldCheck className="h-8 w-8 text-sky-800 animate-pulse mb-2" />
              <span>SCANNING HORIZON FOR TARGETS...</span>
            </div>
          )}
        </AnimatePresence>

        {/* Scroll action button */}
        <button
          onClick={() => {
            const el = document.getElementById("courses");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="mt-5 w-full py-2.5 rounded-xl border border-sky-800 hover:border-amber-500/50 hover:bg-sky-900/20 text-slate-300 hover:text-amber-500 transition-all font-semibold uppercase text-[10px] tracking-wider text-center"
        >
          GO TO COURSE LIST
        </button>
      </div>
    </div>
  );
}
