"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { PlaneTakeoff, Compass } from "lucide-react";

export function LoadingBoard() {
  const [statusIdx, setStatusIdx] = useState(0);
  const statuses = ["BOARDING", "TAXILING", "DEPARTED", "EN ROUTE"];

  useEffect(() => {
    const timer = setInterval(() => {
      setStatusIdx((prev) => (prev < statuses.length - 1 ? prev + 1 : prev));
    }, 450);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-sky-950 flex flex-col items-center justify-center z-50 p-4 font-mono select-none">
      {/* Flight Radar Background Grid lines */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(245,158,11,0.05)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="w-full max-w-lg bg-black border-2 border-sky-850 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        {/* Glow border overlay */}
        <div className="absolute inset-0 rounded-2xl border border-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.05)] pointer-events-none" />

        {/* Airport Header */}
        <div className="flex justify-between items-center border-b border-sky-900/60 pb-4 mb-6">
          <div className="flex items-center gap-2 text-slate-400">
            <Compass className="h-5 w-5 text-amber-500 animate-spin-slow" />
            <span className="text-xs uppercase tracking-widest font-bold">MUMBAI TERMINAL 2</span>
          </div>
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        </div>

        {/* Departure Board Columns */}
        <div className="grid grid-cols-4 gap-2 mb-4 text-[10px] text-slate-500 tracking-wider font-bold">
          <span>FLIGHT</span>
          <span>DESTINATION</span>
          <span className="text-center">DEPARTURE</span>
          <span className="text-right">STATUS</span>
        </div>

        {/* Split Flap Row */}
        <div className="grid grid-cols-4 gap-2 items-center bg-sky-950/20 p-3 rounded-xl border border-sky-900/40 text-slate-100 text-xs sm:text-sm font-bold">
          {/* Flight */}
          <div className="text-amber-500 flex items-center gap-1">
            <PlaneTakeoff className="h-3.5 w-3.5" />
            JSF001
          </div>

          {/* Destination */}
          <div className="tracking-wide">FLIGHT DECK</div>

          {/* Departure */}
          <div className="text-center">20:25</div>

          {/* Status (with cycling text) */}
          <div className="text-right">
            <motion.span
              key={statusIdx}
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                statusIdx === 3
                  ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                  : "bg-amber-500/10 border border-amber-500/30 text-amber-400"
              }`}
            >
              {statuses[statusIdx]}
            </motion.span>
          </div>
        </div>

        {/* Progress Loading Bar */}
        <div className="mt-8 space-y-2">
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <span>PRE-FLIGHT CHECKLIST</span>
            <span className="text-amber-500">
              {Math.min(100, Math.round(((statusIdx + 1) / statuses.length) * 100))}%
            </span>
          </div>
          <div className="h-2 w-full bg-sky-900/40 rounded-full overflow-hidden border border-sky-850">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: `${((statusIdx + 1) / statuses.length) * 100}%` }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-amber-600 to-amber-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
