import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { BOOKING } from "@/lib/booking";
import { ORIENTATION_BOOKING_PAUSED as PAUSED } from "@/lib/orientation-dates";

export const metadata: Metadata = {
  title: "Programs | The Mindful Group",
  description:
    "Workforce training programs: CNA/CBRF, Construction, Financial Literacy, Career Development, and Mental Health Counseling in Milwaukee.",
};

const programs = [
  {
    title: "CNA/CBRF Training",
    tag: "Healthcare",
    description:
      "State-certified nursing assistant and community-based residential facility training. Launch a healthcare career with direct job placement through Mindful Staffing.",
    details: [
      "State-certified CNA and CBRF curriculum",
      ...(PAUSED ? [] : ["Orientation sessions on Tuesdays"]),
      "Direct employment pipeline",
      "Full wraparound support included",
    ],
    href: "/programs/cna-cbrf",
    bookingUrl: BOOKING.cnaCbrf,
  },
  {
    title: "Construction Training",
    tag: "Trades",
    description:
      "9-week building trades program featuring 5 weeks of hands-on remodeling training. Learn real skills on real Milwaukee job sites while contributing to neighborhood revitalization.",
    details: [
      "9-week comprehensive program",
      "5 weeks hands-on remodeling",
      "Real job site experience",
      "Connects to homeownership pathway",
      ...(PAUSED ? [] : ["Tuesday orientation sessions"]),
    ],
    href: "/programs/construction",
    bookingUrl: BOOKING.construction,
  },
  {
    title: "Financial Literacy",
    tag: "Career Readiness",
    description:
      "Master budgeting, saving, and investing. Make informed financial decisions that build long-term wealth and stability for you and your family.",
    details: [
      "Budgeting and saving strategies",
      "Introduction to investing",
      "Credit building and repair",
      "Financial planning for families",
    ],
    href: "/programs/financial-literacy",
    bookingUrl: BOOKING.financialLiteracy,
  },
  {
    title: "Career Development",
    tag: "Career Readiness",
    description:
      "Resume building, interview preparation, and networking strategies. Get personalized coaching to prepare you for career success.",
    details: [
      "Professional resume development",
      "Mock interview practice",
      "Networking strategy",
      "Job search support",
      "1-hour individual sessions",
    ],
    href: "/programs/career-development",
    bookingUrl: BOOKING.careerDevelopment,
  },
  {
    title: "Mental Health Counseling",
    tag: "Wellness",
    description:
      "Personalized counseling sessions covering coping strategies, emotional wellness, and stress management in a safe, confidential environment.",
    details: [
      "Confidential 1-on-1 sessions",
      "Coping strategies and tools",
      "Emotional wellness support",
      "Stress management techniques",
      "Request-to-book for scheduling",
    ],
    href: "/programs/mental-health",
    bookingUrl: BOOKING.mentalHealth,
  },
];

export default function ProgramsPage() {
  return (
    <>
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-primary font-semibold text-sm uppercase tracking-[0.3em] mb-6">
            Training Programs
          </p>
          <h1 className="text-4xl md:text-6xl font-heading text-text leading-tight mb-8">
            Real Skills. <span className="text-primary">Real Careers.</span>
          </h1>
          <p className="text-text-light text-lg max-w-3xl">
            Industry-recognized training with full wraparound support. Every
            program includes child care assistance, transportation, housing
            help, and direct employment placement.
          </p>
        </div>
      </section>

      {/* Photo Banner */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative aspect-[21/9] rounded-lg overflow-hidden">
            <Image src="/images/programs-training.jpg" alt="Adults in a professional workforce training seminar" fill className="object-cover" />
            <div className="absolute inset-0 bg-primary/20" />
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {programs.map((p) => (
            <div
              key={p.title}
              className="bg-white border border-border-light hover:border-primary/30 rounded-lg transition-all duration-300"
            >
              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-5 gap-8 md:gap-12">
                  <div className="md:col-span-3">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[10px] uppercase tracking-[0.2em] border border-border-light text-primary/60 px-2 py-0.5 rounded-md">
                        {p.tag}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-heading text-text mb-4">
                      {p.title}
                    </h2>
                    <p className="text-text-light leading-relaxed mb-6">
                      {p.description}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link
                        href={p.bookingUrl}
                        className="px-8 py-4 bg-accent text-white font-semibold text-sm uppercase tracking-wider rounded-md hover:bg-accent-light transition-colors text-center"
                      >
                        {PAUSED && p.bookingUrl.startsWith(BOOKING.general)
                          ? "Training Updates"
                          : "Book Orientation"}
                      </Link>
                      <Link
                        href={p.href}
                        className="px-8 py-4 border border-primary text-primary text-sm uppercase tracking-wider rounded-md hover:bg-primary/10 transition-colors text-center"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <h3 className="text-text text-sm uppercase tracking-wider mb-4">
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-3">
                      {p.details.map((d, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-primary mt-1 shrink-0">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </span>
                          <span className="text-text-light text-sm">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading text-text mb-6">
            Ready to <span className="text-primary">Get Started?</span>
          </h2>
          <p className="text-text-light text-lg mb-10 max-w-2xl mx-auto">
            {PAUSED
              ? "Training orientations are paused until further notice. Current information about training and orientations is on our booking page."
              : "Attend an orientation session — no commitment required. Learn about our programs, meet the team, and see if it's the right fit."}
          </p>
          <Link
            href={BOOKING.general}
            className="inline-block px-8 py-4 bg-accent text-white font-semibold text-sm uppercase tracking-wider rounded-md hover:bg-accent-light transition-colors"
          >
            {PAUSED ? "Training Updates" : "Book an Orientation"}
          </Link>
        </div>
      </section>
    </>
  );
}
