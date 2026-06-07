"use client";

import { motion } from "motion/react";
import { Radio, Signal } from "lucide-react";
import { Testimonial } from "@/types";

interface ATCMessageProps {
  testimonial: Testimonial;
  index: number;
}

export function ATCMessage({ testimonial, index }: ATCMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -4, borderColor: "rgba(245, 158, 11, 0.4)" }}
      className="bg-black/40 border border-sky-900/60 p-6 rounded-2xl flex flex-col justify-between min-h-[240px] shadow-lg backdrop-blur-sm relative overflow-hidden group transition-all"
    >
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all duration-300 pointer-events-none" />

      {/* Card Header */}
      <div className="flex justify-between items-center border-b border-sky-900/40 pb-3 mb-4 font-mono text-[10px]">
        <div className="flex items-center gap-2 text-amber-500">
          <Radio className="h-4 w-4 animate-pulse" />
          <span className="font-bold tracking-wider uppercase">VERIFIED PILOT RECORD</span>
        </div>
        <div className="flex items-center gap-1 text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-bold font-sans text-[9px] tracking-wide uppercase">STATUS: CLEARED</span>
        </div>
      </div>

      {/* Quote Area */}
      <div className="flex-1 flex flex-col justify-between">
        <p className="text-slate-200 text-sm italic font-sans leading-relaxed relative z-10 pl-3 border-l border-amber-500/30 group-hover:border-amber-500 transition-colors mb-6">
          "{testimonial.quote}"
        </p>

        {/* Card Metadata Footer */}
        <div className="flex justify-between items-end">
          <div>
            <h4 className="font-display font-semibold text-slate-100 text-sm tracking-wide">
              {testimonial.name}
            </h4>
            <span className="text-[10px] text-slate-400 font-mono tracking-wide">
              {testimonial.role}
            </span>
          </div>
          <div className="text-right font-mono">
            <span className="text-[8px] text-slate-500 block uppercase">BATCH YEAR</span>
            <span className="text-[10px] font-bold text-amber-500 tracking-wider">
              {testimonial.batch}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
