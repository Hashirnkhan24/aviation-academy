"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Youtube as YoutubeIcon, Play, Clock, ArrowUpRight } from "lucide-react";
import { VIDEOS } from "@/lib/constants";

export function Youtube() {
  return (
    <section id="media" className="py-24 bg-sky-950/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-[10px] tracking-widest uppercase font-bold">
            <YoutubeIcon className="h-4 w-4" />
            STUDENT RESOURCES & GUIDANCE
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-50 tracking-tight leading-tight">
            Syllabus Guidance & Strategy Videos
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Watch our detailed course syllabus briefings, exam strategy guides, and prep resources designed to help you plan and navigate your pilot training successfully.
          </p>
        </div>

        {/* 5 Video Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {VIDEOS.map((video, idx) => {
            const youtubeUrl = `https://www.youtube.com/watch?v=${video.id}`;

            return (
              <motion.a
                key={video.id}
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-sky-900/15 border border-sky-850 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-lg hover:shadow-glow flex flex-col justify-between group transition-all"
              >
                {/* Thumbnail Header */}
                <div className="relative aspect-video w-full bg-black border-b border-sky-850/60 overflow-hidden">
                  <Image
                    src={video.thumbnailUrl}
                    alt={video.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-103"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover play button icon overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="h-12 w-12 rounded-full bg-black/60 border border-slate-200/25 text-slate-100 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-sky-950 group-hover:scale-105 transition-all shadow-lg">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <h3 className="font-display font-semibold text-sm sm:text-base text-slate-200 group-hover:text-amber-500 transition-colors leading-snug line-clamp-2">
                    {video.title}
                  </h3>

                  <div className="border-t border-sky-850/50 pt-3 flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 bg-sky-950 px-2 py-0.5 rounded border border-sky-850">
                      <Clock className="h-3.5 w-3.5 text-amber-500" />
                      {video.duration || "N/A"} MINS
                    </span>
                    <span className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-0.5">
                      Watch on YouTube
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
