"use client";

import { useState, useEffect } from "react";
import { MessageSquare, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CONTACT_INFO } from "@/lib/constants";

export function WhatsappWidget() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show widget after scrolling 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Show tooltip after widget becomes visible
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setShowTooltip(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setShowTooltip(false);
    }
  }, [isVisible]);

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    "Hi Jet Set Fly, I'm interested in pilot training. Can we schedule a counseling session?"
  )}`;

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 left-6 z-40 flex items-end gap-3 max-w-[280px] sm:max-w-xs select-none">
          {/* Tooltip dialog flyout */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: -10 }}
                className="bg-sky-900 border border-sky-800 text-slate-100 p-3 rounded-2xl shadow-xl relative mb-1.5 flex flex-col gap-1.5 leading-tight"
              >
                {/* Close Tooltip */}
                <button
                  onClick={() => setShowTooltip(false)}
                  className="absolute top-2 right-2 text-slate-400 hover:text-slate-100 p-0.5 rounded focus:outline-none"
                >
                  <X className="h-3 w-3" />
                </button>

                <span className="font-mono text-[9px] text-amber-500 font-bold uppercase tracking-wider">
                  COMMUNICATION CO-PILOT
                </span>
                <p className="text-xs text-slate-300 pr-4">
                  Need pilot guidance? Chat live with Capt. Shoeb for counseling.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] font-bold text-amber-500 hover:text-amber-400 transition-colors uppercase self-start"
                >
                  Connect on WhatsApp
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating WhatsApp Action Button */}
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="h-14 w-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-sky-950 flex items-center justify-center shadow-glow border-2 border-sky-950 focus:outline-none relative group"
            title="Chat on WhatsApp"
          >
            {/* Pulsing ring */}
            <span className="absolute -inset-2 rounded-full border-2 border-emerald-500/30 animate-ping-slow pointer-events-none" />

            <MessageSquare className="h-6 w-6 stroke-[2.5]" />
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  );
}
