"use client";

import { Activity } from "lucide-react";
import { RadarScreen } from "@/components/aviation/radar-screen";

export function Radar() {
  return (
    <section id="radar" className="py-24 bg-sky-950/80 relative overflow-hidden">
      {/* Decorative vertical runway lights lines on edges */}
      <div className="absolute top-0 bottom-0 left-8 border-l border-dashed border-sky-900/30 hidden lg:block" />
      <div className="absolute top-0 bottom-0 right-8 border-r border-dashed border-sky-900/30 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] tracking-widest uppercase font-bold">
            <Activity className="h-4 w-4 animate-pulse" />
            INTERACTIVE COURSE EXPLORER
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-50 tracking-tight leading-tight">
            Explore Our Training Modules
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Use our interactive radar scanner to view our core training modules. Hover or click on any radar blip to inspect course durations, training formats, and start timelines.
          </p>
        </div>

        {/* Center Radar Screen */}
        <RadarScreen />
      </div>
    </section>
  );
}
