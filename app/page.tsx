"use client";

import { useState } from "react";
import { FlightPathNav } from "@/components/navigation/flight-path-nav";
import { Hero } from "@/sections/hero";
import { JourneyTimeline } from "@/sections/journey-timeline";
import { Courses } from "@/sections/courses";
import { Radar } from "@/sections/radar";
import { Instructor } from "@/sections/instructor";
import { Testimonials } from "@/sections/testimonials";
import { Youtube } from "@/sections/youtube";
import { Contact } from "@/sections/contact";
import { Footer } from "@/sections/footer";
import { AltitudeMeter } from "@/components/aviation/altitude-meter";
import { WhatsappWidget } from "@/components/aviation/whatsapp-widget";

export default function Home() {
  const [prefilledCourse, setPrefilledCourse] = useState<string | undefined>(undefined);

  const handleSelectCourse = (code: string) => {
    setPrefilledCourse(code);
  };

  const clearPrefill = () => {
    setPrefilledCourse(undefined);
  };

  return (
    <>
      {/* Sticky flight path navigation */}
      <FlightPathNav />

      {/* Main viewport segments */}
      <main className="flex-1">
        <Hero />
        <JourneyTimeline />
        <Courses onSelectCourse={handleSelectCourse} />
        <Radar />
        <Instructor />
        <Testimonials />
        <Youtube />
        <Contact prefilledCourseCode={prefilledCourse} clearPrefill={clearPrefill} />
      </main>

      {/* Widgets & Footer */}
      <Footer />
      <AltitudeMeter />
      <WhatsappWidget />
    </>
  );
}
