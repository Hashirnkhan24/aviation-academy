"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { COURSES } from "@/lib/constants";

// Form validation schema using Zod 4 unified error parameter syntax
const bookingSchema = z.object({
  fullName: z
    .string({ error: "Full name is required" })
    .min(2, { error: "Name must be at least 2 characters" }),
  phone: z
    .string({ error: "Contact number is required" })
    .regex(/^[6-9]\d{9}$/, { error: "Enter a valid 10-digit Indian mobile number" }),
  email: z
    .string({ error: "Email address is required" })
    .email({ error: "Enter a valid email address" }),
  selectedCourse: z
    .string({ error: "Please select a course" })
    .min(1, { error: "Please select a course" }),
  timeline: z
    .string({ error: "Please specify your timeline" })
    .min(1, { error: "Please specify your timeline" }),
  message: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  prefilledCourseCode?: string;
  clearPrefill?: () => void;
}

export function BookingForm({ prefilledCourseCode, clearPrefill }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      selectedCourse: "",
      timeline: "",
      message: "",
    },
  });

  // Prefill the course dropdown if requested from course cards
  useEffect(() => {
    if (prefilledCourseCode) {
      setValue("selectedCourse", prefilledCourseCode);
      // Scroll to the contact form smoothly
      const contactSec = document.getElementById("contact");
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: "smooth" });
      }
      if (clearPrefill) clearPrefill();
    }
  }, [prefilledCourseCode, setValue, clearPrefill]);

  const onSubmit = async (data: BookingFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus("success");
        reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-sky-900/20 border border-sky-850 p-6 sm:p-8 rounded-2xl shadow-xl backdrop-blur-sm relative overflow-hidden w-full text-left">
      <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Form Submission States */}
      {submitStatus === "success" ? (
        <div className="flex flex-col items-center text-center py-10 space-y-4">
          <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400">
            <CheckCircle className="h-8 w-8 animate-pulse" />
          </div>
          <h3 className="font-display font-bold text-xl text-slate-100 uppercase tracking-wide">
            Counseling Request Sent
          </h3>
          <p className="text-sm text-slate-300 max-w-sm">
            Your booking details have been successfully received. Captain Shoeb or our academic advisors will contact you shortly to schedule your session.
          </p>
          <button
            onClick={() => setSubmitStatus("idle")}
            className="px-5 py-2 rounded-xl bg-sky-900/60 border border-sky-800 hover:border-amber-500/30 text-xs font-semibold text-slate-200 hover:text-amber-500 transition-colors"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {submitStatus === "error" && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-3">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <span>Submission failed. Network connection interrupted. Please try again.</span>
            </div>
          )}

          {/* Full Name */}
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="text-[10px] font-mono font-semibold tracking-widest text-slate-400 uppercase">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="e.g. Sakshi Shethji"
              {...register("fullName")}
              className={`w-full bg-sky-950 border rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500/60 transition-colors ${
                errors.fullName ? "border-rose-500/50" : "border-sky-850"
              }`}
            />
            {errors.fullName && (
              <span className="text-[10px] font-mono text-rose-400 block mt-1">
                {errors.fullName.message}
              </span>
            )}
          </div>

          {/* Contact Number & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone */}
            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-[10px] font-mono font-semibold tracking-widest text-slate-400 uppercase">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="10-digit mobile number"
                {...register("phone")}
                className={`w-full bg-sky-950 border rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500/60 transition-colors ${
                  errors.phone ? "border-rose-500/50" : "border-sky-850"
                }`}
              />
              {errors.phone && (
                <span className="text-[10px] font-mono text-rose-400 block mt-1">
                  {errors.phone.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-[10px] font-mono font-semibold tracking-widest text-slate-400 uppercase">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="yourname@domain.com"
                {...register("email")}
                className={`w-full bg-sky-950 border rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500/60 transition-colors ${
                  errors.email ? "border-rose-500/50" : "border-sky-850"
                }`}
              />
              {errors.email && (
                <span className="text-[10px] font-mono text-rose-400 block mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>
          </div>

          {/* Course Selection Dropdown */}
          <div className="space-y-1.5">
            <label htmlFor="selectedCourse" className="text-[10px] font-mono font-semibold tracking-widest text-slate-400 uppercase">
              Select Course
            </label>
            <select
              id="selectedCourse"
              {...register("selectedCourse")}
              className={`w-full bg-sky-950 border rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-500/60 transition-colors ${
                errors.selectedCourse ? "border-rose-500/50" : "border-sky-850"
              }`}
            >
              <option value="" disabled className="text-slate-600">Select course...</option>
              {COURSES.map((course) => (
                <option key={course.code} value={course.code} className="bg-sky-950 text-slate-200">
                  {course.name} ({course.code})
                </option>
              ))}
            </select>
            {errors.selectedCourse && (
              <span className="text-[10px] font-mono text-rose-400 block mt-1">
                {errors.selectedCourse.message}
              </span>
            )}
          </div>

          {/* Timeline Dropdown */}
          <div className="space-y-1.5">
            <label htmlFor="timeline" className="text-[10px] font-mono font-semibold tracking-widest text-slate-400 uppercase">
              When do you plan to start?
            </label>
            <select
              id="timeline"
              {...register("timeline")}
              className={`w-full bg-sky-950 border rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-500/60 transition-colors ${
                errors.timeline ? "border-rose-500/50" : "border-sky-850"
              }`}
            >
              <option value="" disabled className="text-slate-600">Select timeline...</option>
              <option value="immediate" className="bg-sky-950 text-slate-200">Immediate (Within 1 Month)</option>
              <option value="next_batch" className="bg-sky-950 text-slate-200">Next Batch (1-3 Months)</option>
              <option value="planning" className="bg-sky-950 text-slate-200">Planning stage (3+ Months)</option>
            </select>
            {errors.timeline && (
              <span className="text-[10px] font-mono text-rose-400 block mt-1">
                {errors.timeline.message}
              </span>
            )}
          </div>

          {/* Optional Message */}
          <div className="space-y-1.5">
            <label htmlFor="message" className="text-[10px] font-mono font-semibold tracking-widest text-slate-400 uppercase">
              Additional Questions / Comments (Optional)
            </label>
            <textarea
              id="message"
              rows={3}
              placeholder="Tell us about your educational background or aviation career goals..."
              {...register("message")}
              className="w-full bg-sky-950 border border-sky-850 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500/60 transition-colors resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-sky-950 font-bold text-sm tracking-widest uppercase transition-all shadow-md hover:shadow-glow flex items-center justify-center gap-2 cursor-pointer disabled:bg-sky-900/40 disabled:text-slate-500 disabled:border-sky-800 disabled:cursor-not-allowed border border-amber-500/20 mt-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                Sending Request...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 stroke-[2.5] shrink-0" />
                Book Free Counseling Session
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
