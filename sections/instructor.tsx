"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { ShieldAlert, Compass, Globe, Phone, Mail } from "lucide-react";
import { motion, useInView, animate } from "motion/react";
import { CONTACT_INFO } from "@/lib/constants";

// Reusable Counter component that counts up when it enters viewport
function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        ease: "easeOut",
        onUpdate: (latest) => setCount(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, value, duration]);

  return <span ref={ref} className="tabular-nums">{count}</span>;
}

export function Instructor() {
  return (
    <section id="instructor" className="py-24 bg-sky-950 relative overflow-hidden">
      {/* Background ambient glow behind instructor */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Column 1: Image Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[340px] aspect-[4/5] sm:max-w-[380px] rounded-2xl overflow-hidden border border-sky-850 shadow-2xl group"
            >
              {/* Inner ambient shadows */}
              <div className="absolute inset-0 bg-gradient-to-t from-sky-950 via-transparent to-transparent z-10 pointer-events-none" />
              
              <Image
                src="/images/captain-shoeb.jpg"
                alt="Captain Shoeb Shaikh in Pilot Uniform"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 340px, 380px"
              />

              {/* Pilot Info Badge inside photo frame */}
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-sky-950/80 backdrop-blur-md p-4 rounded-xl border border-sky-850">
                <span className="font-mono text-[9px] text-amber-500 font-bold uppercase tracking-widest block mb-0.5">
                  COMMAND CREW ID
                </span>
                <h4 className="font-display font-bold text-slate-100 text-sm">
                  CAPT. SHOEB SHAIKH
                </h4>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                  Trainee First Officer, Air India
                </p>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Biography & Stats */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-[10px] tracking-widest uppercase font-bold">
                <ShieldAlert className="h-4 w-4" />
                COMMAND BRIEFING
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-50 tracking-tight leading-tight">
                Meet Your Chief Instructor
              </h2>
              <p className="font-display font-semibold text-lg sm:text-xl text-amber-500 italic">
                "I am a Passionate Flyer and A Good Teacher."
              </p>
            </div>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
              <p>
                Learn from an active industry pilot. Captain Shoeb Shaikh founded Jet Set Fly Aviation in June 2020, bringing years of teaching expertise directly into the ground school environment.
              </p>
              <p>
                Under his leadership, over 500 candidates have been mentored. Having completed his own intensive training and secured a position as a Trainee First Officer at Air India Limited (since Sep 2023), Capt. Shoeb understands exactly what it takes to crack current domestic airline evaluations and tricky DGCA ground tests on the first try.
              </p>
            </div>

            {/* Micro counters section */}
            <div className="grid grid-cols-3 gap-4 border-y border-sky-900/40 py-6 my-6 select-none">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl text-amber-500">
                  <Counter value={6} />+
                </h3>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase block mt-1">
                  Years Coaching
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl text-amber-500">
                  <Counter value={500} />+
                </h3>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase block mt-1">
                  Mentored Students
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl text-emerald-400 flex items-center leading-none">
                  AI
                </h3>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase block mt-1">
                  Air India FO
                </span>
              </div>
            </div>

            {/* Quick Officer contact details */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2 font-mono text-xs text-slate-400">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="flex items-center gap-2.5 hover:text-amber-500 transition-colors"
              >
                <Phone className="h-4 w-4 text-amber-500" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-amber-500 transition-colors"
              >
                <Mail className="h-4 w-4 text-amber-500" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={`https://${CONTACT_INFO.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-amber-500 transition-colors"
              >
                <Globe className="h-4 w-4 text-amber-500" />
                <span>{CONTACT_INFO.website}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
