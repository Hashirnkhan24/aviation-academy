"use client";

import Image from "next/image";
import { Youtube, Instagram, MessageSquare, ArrowUp, Mail, ShieldAlert } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

export function Footer() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-black/80 border-t border-sky-900/60 pt-16 pb-8 select-none text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-sky-900/40 pb-12">
          
          {/* Col 1: Brand (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => handleScrollTo("hero")}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="relative h-9 w-9 overflow-hidden rounded bg-sky-900/40 p-1 border border-amber-500/20">
                <Image
                  src="/images/logo.png"
                  alt="Jet Set Fly Logo"
                  fill
                  className="object-contain p-0.5"
                  sizes="36px"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-display font-bold text-base tracking-wider text-slate-100 flex items-center leading-none">
                  JET SET FLY
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 ml-1 animate-pulse-glow" />
                </span>
                <span className="font-sans text-[9px] tracking-widest text-slate-400 uppercase mt-0.5">
                  Aviation Academy
                </span>
              </div>
            </button>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Mumbai's premier aviation ground school training academy. Spearheaded by active airline pilots to deliver CPL & ATPL exam success.
            </p>
            {/* Social channels */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.youtube.com/@jetsetflyaviation25"
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-lg bg-sky-900/35 border border-sky-850 hover:border-amber-500/30 flex items-center justify-center text-slate-400 hover:text-amber-500 transition-colors"
                title="Subscribe on YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com/jetsetfly_aviation"
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-lg bg-sky-900/35 border border-sky-850 hover:border-amber-500/30 flex items-center justify-center text-slate-400 hover:text-amber-500 transition-colors"
                title="Follow on Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-lg bg-sky-900/35 border border-sky-850 hover:border-amber-500/30 flex items-center justify-center text-slate-400 hover:text-amber-500 transition-colors"
                title="Message on WhatsApp"
              >
                <MessageSquare className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Courses links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-[10px] text-slate-500 font-bold tracking-widest uppercase">
              PILOT COURSES
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li>
                <button
                  onClick={() => handleScrollTo("courses")}
                  className="hover:text-amber-500 transition-colors"
                >
                  Commercial Pilot License (CPL)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo("courses")}
                  className="hover:text-amber-500 transition-colors"
                >
                  Airline Transport Pilot License (ATPL)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo("courses")}
                  className="hover:text-amber-500 transition-colors"
                >
                  A320 / B737 Type Rating Prep
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo("courses")}
                  className="hover:text-amber-500 transition-colors"
                >
                  Airline Prep & Interview Mocking
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-[10px] text-slate-500 font-bold tracking-widest uppercase">
              TOWER RADAR
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li>
                <button onClick={() => handleScrollTo("hero")} className="hover:text-amber-500 transition-colors">
                  Departure
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo("journey")} className="hover:text-amber-500 transition-colors">
                  Taxi Roadmap
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo("courses")} className="hover:text-amber-500 transition-colors">
                  Takeoff
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo("instructor")} className="hover:text-amber-500 transition-colors">
                  Cruise Crew
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo("contact")} className="hover:text-amber-500 transition-colors">
                  Arrival Comms
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact summary (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-[10px] text-slate-500 font-bold tracking-widest uppercase">
              FLIGHT CO-ORDINATES
            </h4>
            <div className="text-xs text-slate-400 space-y-2.5 font-sans leading-relaxed">
              <p>{CONTACT_INFO.address}</p>
              <div className="flex flex-col gap-1 font-mono text-[11px] pt-1">
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="hover:text-amber-500 transition-colors flex items-center gap-1.5"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  {CONTACT_INFO.phone}
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-amber-500 transition-colors flex items-center gap-1.5 break-all"
                >
                  <Mail className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="h-4.5 w-4.5 text-slate-600 shrink-0" />
            <span>
              &copy; {new Date().getFullYear()} Jet Set Fly Aviation Academy. All airspace rights reserved.
            </span>
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1 hover:text-amber-500 transition-colors font-bold uppercase focus:outline-none"
          >
            Back to Flight Deck
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
