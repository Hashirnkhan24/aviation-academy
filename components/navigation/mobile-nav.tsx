"use client";

import { motion } from "motion/react";
import { Phone, Mail, Compass, ChevronRight } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";
import { NAV_POINTS } from "./flight-path-nav";

interface MobileNavProps {
  activeSection: string;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function MobileNav({ activeSection, onClose, onNavigate }: MobileNavProps) {
  // Container animation
  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    show: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -10 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      className="fixed inset-0 top-16 z-35 bg-sky-950/98 backdrop-blur-2xl flex flex-col justify-between px-6 py-8 border-t border-sky-900/60 overflow-y-auto"
    >
      {/* Navigation Links */}
      <div className="flex flex-col gap-6">
        <span className="font-mono text-xs text-amber-500 uppercase tracking-widest border-b border-sky-900/50 pb-2">
          FLIGHT PATH RADAR
        </span>

        <div className="flex flex-col gap-2">
          {NAV_POINTS.map((point) => {
            const isActive = point.id === activeSection;

            return (
              <motion.button
                key={point.id}
                variants={itemVariants}
                onClick={() => onNavigate(point.id)}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 text-left ${
                  isActive
                    ? "bg-sky-900/40 border-amber-500/50 text-amber-500 shadow-glow"
                    : "bg-sky-900/10 border-sky-900/40 text-slate-300"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`font-mono text-xs px-2.5 py-1 rounded border ${
                      isActive
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                        : "bg-sky-950/50 border-sky-800 text-slate-400"
                    }`}
                  >
                    {point.code}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base">{point.label}</h3>
                    <p className="text-xs text-slate-400">{point.description}</p>
                  </div>
                </div>
                <ChevronRight
                  className={`h-5 w-5 transition-transform ${
                    isActive ? "text-amber-500 translate-x-1" : "text-slate-500"
                  }`}
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Quick Contacts Footer in Menu */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col gap-4 pt-6 border-t border-sky-900/50 text-slate-400"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">
          COMMUNICATION CENTRE
        </span>
        <div className="flex flex-col gap-3">
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="flex items-center gap-3 text-sm hover:text-amber-400 transition-colors"
          >
            <div className="h-9 w-9 rounded-lg bg-sky-900/40 border border-sky-850 flex items-center justify-center text-amber-500">
              <Phone className="h-4 w-4" />
            </div>
            <span>{CONTACT_INFO.phone}</span>
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-3 text-sm hover:text-amber-400 transition-colors"
          >
            <div className="h-9 w-9 rounded-lg bg-sky-900/40 border border-sky-850 flex items-center justify-center text-amber-500">
              <Mail className="h-4 w-4" />
            </div>
            <span className="break-all">{CONTACT_INFO.email}</span>
          </a>
          <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-400">
            <div className="h-9 w-9 rounded-lg bg-sky-900/40 border border-sky-850 flex items-center justify-center text-amber-500 shrink-0">
              <Compass className="h-4 w-4" />
            </div>
            <span className="pt-1">{CONTACT_INFO.address}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
