"use client";

import { Mail, Phone, MapPin, Globe, CalendarRange } from "lucide-react";
import { BookingForm } from "@/components/forms/booking-form";
import { CONTACT_INFO } from "@/lib/constants";

interface ContactProps {
  prefilledCourseCode?: string;
  clearPrefill?: () => void;
}

export function Contact({ prefilledCourseCode, clearPrefill }: ContactProps) {
  return (
    <section id="contact" className="py-24 bg-sky-950 relative overflow-hidden">
      {/* Decorative background grid and gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Info */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-[10px] tracking-widest uppercase font-bold">
                <CalendarRange className="h-4 w-4" />
                GET IN TOUCH
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-50 tracking-tight leading-tight">
                Book a Free Counseling Session
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Speak directly with Captain Shoeb Shaikh to map out your pilot training journey. Register today for a free counseling and guidance session.
              </p>
            </div>

            {/* Structured Info items */}
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-sky-900/40 border border-sky-850 flex items-center justify-center text-amber-500 shrink-0 shadow-inner">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase block">
                    ADMISSIONS HOTLINE
                  </span>
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="text-slate-100 font-display font-bold text-base hover:text-amber-500 transition-colors block mt-0.5"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                  <span className="text-[10px] text-slate-400 font-sans mt-0.5 block">
                    Contact Capt. Shoeb Shaikh
                  </span>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-sky-900/40 border border-sky-850 flex items-center justify-center text-amber-500 shrink-0 shadow-inner">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase block">
                    EMAIL ADDRESS
                  </span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-slate-100 font-display font-bold text-base hover:text-amber-500 transition-colors block mt-0.5 break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                  <span className="text-[10px] text-slate-400 font-sans mt-0.5 block">
                    General Inquiries & Syllabus Requests
                  </span>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-sky-900/40 border border-sky-850 flex items-center justify-center text-amber-500 shrink-0 shadow-inner">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase block">
                    OUR OFFICE / CAMPUS ADDRESS
                  </span>
                  <p className="text-slate-100 font-display font-bold text-sm leading-relaxed mt-0.5 max-w-sm">
                    {CONTACT_INFO.address}
                  </p>
                  <span className="text-[10px] text-slate-400 font-sans mt-0.5 block">
                    Located in Vikhroli West, Mumbai
                  </span>
                </div>
              </div>

              {/* Website */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-sky-900/40 border border-sky-850 flex items-center justify-center text-amber-500 shrink-0 shadow-inner">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase block">
                    WEBSITE
                  </span>
                  <a
                    href={`https://${CONTACT_INFO.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-100 font-display font-bold text-base hover:text-amber-500 transition-colors block mt-0.5"
                  >
                    {CONTACT_INFO.website}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Form */}
          <div className="lg:col-span-7 w-full">
            <BookingForm
              prefilledCourseCode={prefilledCourseCode}
              clearPrefill={clearPrefill}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
