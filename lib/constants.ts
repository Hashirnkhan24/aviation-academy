import { Course, Testimonial, Video, TimelineStep } from "@/types";

export const COURSES: Course[] = [
	{
		code: "CPL",
		name: "Commercial Pilot License (CPL) Prep",
		gate: "GATE 01",
		duration: "12 - 18 Months",
		description:
			"Comprehensive ground school preparation for DGCA examinations and RTR(A) licensing, supplemented by flight training advisory services.",
		syllabus: [
			"Air Navigation (General & Instruments)",
			"Aviation Meteorology (Weather & Forecasts)",
			"Air Regulations (ICAO & National Rules)",
			"Technical General (Aircraft Systems, Engines, Instruments)",
			"Technical Specific (Aircraft Specific Systems)",
			"RTR(A) Radio Telephony License Preparation",
		],
		features: [
			"Mentorship by Active Airline Captains",
			"Interactive Smart Classroom Environment",
			"Regular Mock Examinations & Assessment Reports",
			"RTR(A) Practical Simulated Viva Sessions",
			"Flight Training Club Selection & Paperwork Assistance",
		],
		eligibility:
			"10+2 with Physics and Mathematics (or equivalent), minimum 16 years of age to start, Class II Medical clearance.",
	},
	{
		code: "ATPL",
		name: "Airline Transport Pilot License (ATPL) Prep",
		gate: "GATE 02",
		duration: "6 Months",
		description:
			"Advanced theoretical training designed for experienced Commercial Pilots preparing for command roles and ATPL examinations.",
		syllabus: [
			"ATPL Air Navigation (Advanced Flight Planning)",
			"ATPL Meteorology (Global Weather Systems)",
			"ATPL Radio Aids & Instruments",
			"Oral Examination Coaching & Simulator Concepts",
		],
		features: [
			"Focused Exam-Oriented Test Prep Series",
			"One-on-One Captain Mentorship",
			"Flexible Batch Timings for Flying Pilots",
			"Conceptual Clarity on Jet-Transport Operations",
		],
		eligibility:
			"Valid CPL (India), minimum 1,500 flying hours (under specified categories), Class I Medical clearance.",
	},
	{
		code: "TYP",
		name: "A320 / B737 Type Rating Preparation",
		gate: "GATE 03",
		duration: "2 - 3 Months",
		description:
			"Pre-type rating systems ground school preparing you for simulator training on modern commercial jetliners.",
		syllabus: [
			"Aircraft Systems Walkthrough (FCOM Vol 1 & 2)",
			"Flight Management Guidance System (FMGS/FMS)",
			"Standard Operating Procedures (SOPs) & Callouts",
			"Normal & Non-Normal Cockpit Drill Procedures",
		],
		features: [
			"Standard Cockpit Panel Trainer Access",
			"Active A320/B737 First Officer Mentors",
			"Simulator Profile Briefing & SOP Drills",
			"Systems Performance & Weight/Balance Calculations",
		],
		eligibility:
			"Cleared DGCA CPL Examinations, RTR(A) License Holder, ready for Type Rating training.",
	},
	{
		code: "PREP",
		name: "Airline Entrance & Interview Preparation",
		gate: "GATE 04",
		duration: "1 Month",
		description:
			"Final polish training to clear competitive entrance tests and cadet pilot interview rounds for major domestic airlines.",
		syllabus: [
			"Aviation Technical Trivia & Core DGCA Concepts",
			"Crew Resource Management (CRM) & Human Factors",
			"Compass Test & Psychometric Mock Appraisals",
			"Group Discussions & Personal Interview Strategies",
		],
		features: [
			"Mock Interviews with Senior Captains",
			"Group Discussion Workgroup Audits",
			"Confidence Building & Professional Body Language",
			"Up-to-Date Domestic Airline Entrance Pattern Database",
		],
		eligibility:
			"CPL Holders or Cadet Pilot Candidates awaiting final selection rounds.",
	},
];

export const TESTIMONIALS: Testimonial[] = [
	{
		quote:
			"Jet set fly academy was informative and engaging, with knowledgeable instructor and comprehensive content. Highly recommended for anyone interested in aviation.",
		name: "Sakshi Shethji",
		role: "Student Pilot",
		batch: "2024 Batch",
	},
	{
		quote:
			"JET SET FLY is one of the best academy for an aspiring pilot. The environment of the class is just amazing especially when Capt Shoeb sir himself teaches you all the subjects with such amazing teaching skills. The best part is that they not only teach you but also help u throughout the process.",
		name: "Gauri",
		role: "Student Pilot",
		batch: "2024 Batch",
	},
	{
		quote:
			"Hey everyone so glad to write this review for jet set fly this institute came as a blessing to me and it changed my life as a student pilot i was able to clear all the exams with the help of capt shoeb sheikh.",
		name: "Imaad",
		role: "Student Pilot",
		batch: "2023 Batch",
	},
];

export const VIDEOS: Video[] = [
	{
		id: "S0HC8ch9QWQ",
		title: " Pilot Layover Vlog",
		duration: "4:15",
		thumbnailUrl: "https://img.youtube.com/vi/S0HC8ch9QWQ/maxresdefault.jpg",
	},
	{
		id: "PifL4wC5EoQ",
		title: "Is This Flying School CPL Program Worth",
		duration: "8:32",
		thumbnailUrl: "https://img.youtube.com/vi/PifL4wC5EoQ/maxresdefault.jpg",
	},
	{
		id: "W5qnpdWwPr0",
		title: "CPL Ground School Syllabus & Study Methods",
		duration: "6:45",
		thumbnailUrl: "https://img.youtube.com/vi/W5qnpdWwPr0/maxresdefault.jpg",
	},
	{
		id: "zEEd3QG7G8U",
		title: "HOW TO STUDY FOR DGCA EXAMS",
		duration: "11:20",
		thumbnailUrl: "https://img.youtube.com/vi/zEEd3QG7G8U/maxresdefault.jpg",
	},
	{
		id: "9qFVa2F3EBU",
		title: "HOW PILOTS TALK TO ATC ON DAILY FLIGHTS",
		duration: "9:15",
		thumbnailUrl: "https://img.youtube.com/vi/9qFVa2F3EBU/maxresdefault.jpg",
	},
];

export const TIMELINE_STEPS: TimelineStep[] = [
	{
		step: 1,
		title: "10+2 Education & Class II Medical",
		subtitle: "Ground Support",
		description:
			"Secure Physics & Mathematics background at 10+2 level. Undergo Class II Medical evaluation by a DGCA-empanelled medical examiner.",
		status: "completed",
	},
	{
		step: 2,
		title: "DGCA Computer Number Registration",
		subtitle: "Pre-Flight Clearance",
		description:
			"Obtain your unique DGCA Computer Number through the EGCA portal, which is mandatory to apply for ground exams.",
		status: "completed",
	},
	{
		step: 3,
		title: "Jet Set Fly Ground School Theory",
		subtitle: "Taxi Phase",
		description:
			"Attend daily interactive lectures with Captain Shoeb. Master Navigation, Meteorology, Regulations, and Technical subjects.",
		status: "active",
	},
	{
		step: 4,
		title: "Clear DGCA & RTR(A) Exams",
		subtitle: "Takeoff Phase",
		description:
			"Pass the official DGCA theoretical exams. Crack the WPC RTR(A) exam to secure your Radio Telephony license.",
		status: "scheduled",
	},
	{
		step: 5,
		title: "Flight Training (200 Hours)",
		subtitle: "Climb Phase",
		description:
			"Complete 200 hours of flying time at partner flight schools in India or abroad, covering solo, cross-country, and instrument hours.",
		status: "scheduled",
	},
	{
		step: 6,
		title: "Type Rating & Airline Prep",
		subtitle: "Cruise Phase",
		description:
			"Earn system specialization on Airbus A320 or Boeing 737. Train for airline written tests, simulators, and panels.",
		status: "scheduled",
	},
	{
		step: 7,
		title: "Flight Deck Placement as First Officer",
		subtitle: "Destination Reached",
		description:
			"Join a commercial carrier as a Trainee First Officer, moving from cadet to airline pilot crew member.",
		status: "scheduled",
	},
];

export const CONTACT_INFO = {
	email: "Getsetfly25@gmail.com",
	phone: "+91-898-387-8753",
	address:
		"Kailash Business Park, B-Wing 705, 7th Floor, Vikhroli West, Mumbai, Maharashtra, Powai, Mumbai - 400076",
	whatsapp: "918983878753",
	website: "jetsetflyaviation.com",
};
