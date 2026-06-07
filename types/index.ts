export interface Course {
  code: string;
  name: string;
  gate: string;
  duration: string;
  description: string;
  syllabus: string[];
  features: string[];
  eligibility: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  batch: string;
}

export interface Video {
  id: string;
  title: string;
  duration?: string;
  thumbnailUrl: string;
}

export interface TimelineStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  status: "completed" | "active" | "scheduled";
}
