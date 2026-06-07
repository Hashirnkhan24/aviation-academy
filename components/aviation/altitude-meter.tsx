"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { formatNumber } from "@/lib/utils";

export function AltitudeMeter() {
  const [altitude, setAltitude] = useState(0);
  const { scrollYProgress } = useScroll();

  // Listen to the scroll progress and update altitude state (0 to 35,000 ft)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const calculatedAltitude = Math.round(latest * 35000);
    // Round to nearest 100 for a more realistic rapid altimeter effect
    setAltitude(Math.min(35000, Math.max(0, Math.round(calculatedAltitude / 100) * 100)));
  });

  return (
    <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4 bg-sky-950/60 border border-sky-900/60 backdrop-blur-md px-3.5 py-6 rounded-full w-14 shadow-2xl">
      {/* Top Label (Cruise Altitude) */}
      <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-bold">
        CRZ
      </span>

      {/* Vertical Altimeter track */}
      <div className="relative w-1.5 h-36 bg-sky-900/60 rounded-full overflow-hidden border border-sky-850">
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-600 to-amber-400 origin-bottom"
          style={{ scaleY: scrollYProgress }}
        />
      </div>

      {/* Bottom Label (Ground) */}
      <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-bold">
        GND
      </span>

      {/* Readout Indicator */}
      <div className="flex flex-col items-center mt-2 border-t border-sky-900/40 pt-4 w-full">
        <span className="font-mono text-[8px] text-slate-400 tracking-wider block">
          ALTITUDE
        </span>
        <div className="font-mono text-xs font-bold text-amber-500 flex flex-col items-center mt-1">
          <span className="tabular-nums">{formatNumber(altitude)}</span>
          <span className="text-[8px] text-slate-400 font-semibold tracking-widest -mt-0.5">FT</span>
        </div>
      </div>
    </div>
  );
}
