"use client";

import { MessageSquareCode } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { ATCMessage } from "@/components/aviation/atc-message";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-sky-950/90 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-[10px] tracking-widest uppercase font-bold">
            <MessageSquareCode className="h-4 w-4" />
            ATC MESSAGE COMMS
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-50 tracking-tight leading-tight">
            Clearance Reports From Our Students
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Listen in on live feedback from student pilots who cracked their DGCA ground schools under Captain Shoeb's training.
          </p>
        </div>

        {/* Testimonials grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, idx) => (
            <ATCMessage key={idx} testimonial={testimonial} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
