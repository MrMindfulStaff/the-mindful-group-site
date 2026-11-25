"use client";

import Link from "next/link";
import Image from "next/image";
import { BOOKING } from "@/lib/booking";
import { ORIENTATION_BOOKING_PAUSED as PAUSED } from "@/lib/orientation-dates";
import { motion } from "framer-motion";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import WagesTicker from "@/components/WagesTicker";
import PhotoCarousel from "@/components/PhotoCarousel";

const metrics = [
  { value: 525, suffix: "+", label: "People Trained" },
  { value: 90, suffix: "%", label: "Graduation Rate" },
  { value: 85, suffix: "%", label: "Job Placement" },
  { value: 65, prefix: "$", suffix: "M+", label: "Wages Generated" },
];

const programs = [
  {
    title: "CNA/CBRF Training",
    description:
      "State-certified nursing assistant and community-based residential facility training. Launch a healthcare career with hands-on instruction and direct job placement.",
    href: "/programs/cna-cbrf",
    duration: "5 Weeks",
    tag: "Healthcare",
  },
  {
    title: "Construction Training",
    description:
      "9-week building trades program featuring 5 weeks of hands-on remodeling training. Learn real skills on real job sites.",
    href: "/programs/construction",
    duration: "9 Weeks",
    tag: "Trades",
  },
  {
    title: "Career Development",
    description:
      "Resume building, interview techniques, and networking strategies to prepare you for career success.",
    href: "/programs/career-development",
    duration: "Ongoing",
    tag: "Career",
  },
];

const supportServices = [
  {
    title: "Child Care",
    description:
      "Vouchers covering first month of childcare for up to 2 children when graduates lose state benefits after employment.",
    href: "/support/childcare",
  },
  {
    title: "Transportation",
    description:
      "Bus passes, Uber/Lyft rides, group pick-up, and driver's education for students maintaining 90%+ attendance.",
    href: "/support/transportation",
  },
  {
    title: "Housing",
    description:
      "Emergency shelter, rooming houses, family housing partnerships, and a rent-to-own homeownership pathway.",
    href: "/support/housing",
  },
  {
    title: "Re-Entry",
    description:
      "Partnerships with the DA, Justice Point, and Public Defender to support returning citizens through training and employment.",
    href: "/support/reentry",
  },
];

function FallbackHome() {
  return (
    <>
      {/* NEW Image Hero — hero image centered with flanking medallions */}
      <section className="w-full mt-[72px] px-4 md:px-8">
        <div className="mx-auto flex items-center justify-center gap-4 md:gap-8 max-w-[1600px]">
          {/* Left medallion — hidden on small screens where it would crowd */}
          <div className="hidden md:block flex-shrink-0">
            <Image
              src="/images/tmg-logo.png"
              alt="The Mindful Group"
              width={320}
              height={320}
              className="w-[18vw] max-w-[280px] h-auto object-contain drop-shadow-2xl"
            />
          </div>

          {/* Hero image + overlay buttons */}
          <div className="relative w-full max-w-5xl">
            <Image
              src="/images/tmg-hero.png"
              alt="Permanent doors out of poverty — The Mindful Group"
              width={1200}
              height={628}
              className="w-full h-auto block"
              priority
            />
            <div className="absolute z-10 flex flex-wrap gap-[1.5%]" style={{ top: "70%", left: "3%" }}>
              <Link
                href="/book-online"
                className="px-[2.5vw] py-[0.8vw] bg-[#C9A030] hover:bg-[#b8911f] text-black font-bold uppercase tracking-wider rounded transition-colors whitespace-nowrap shadow-lg text-[1.2vw] min-text-[11px]"
                style={{ fontSize: "clamp(11px, 1.2vw, 15px)" }}
              >
                {PAUSED ? "Training Updates →" : "Start Your Journey →"}
              </Link>
              <Link
                href="/programs"
                className="px-[2.5vw] py-[0.8vw] border-2 border-white/90 text-white font-bold uppercase tracking-wider rounded hover:bg-white/20 transition-colors whitespace-nowrap shadow-lg"
                style={{ fontSize: "clamp(11px, 1.2vw, 15px)" }}
              >
                Our Programs
              </Link>
            </div>
          </div>

          {/* Right medallion */}
          <div className="hidden md:block flex-shrink-0">
            <Image
              src="/images/tmg-logo.png"
              alt=""
              aria-hidden="true"
              width={320}
              height={320}
              className="w-[18vw] max-w-[280px] h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Original Hero (logo removed) */}
      <section className="relative pt-16 pb-12 bg-gradient-to-br from-secondary via-secondary to-primary overflow-hidden min-h-[70vh]">
        {/* Abstract flowing wave background */}
        <div className="absolute inset-0 z-[1] overflow-hidden">
          {/* Large slow wave - teal */}
          <svg className="absolute -bottom-1 left-0 w-[200%] h-64 md:h-80 animate-[wave_18s_ease-in-out_infinite]" viewBox="0 0 2400 200" preserveAspectRatio="none">
            <path d="M0,100 C400,160 800,40 1200,100 C1600,160 2000,40 2400,100 L2400,200 L0,200 Z" fill="#1A7A5C" fillOpacity="0.25" />
          </svg>
          {/* Medium wave - accent orange */}
          <svg className="absolute -bottom-1 left-0 w-[200%] h-52 md:h-72 animate-[wave_14s_ease-in-out_infinite_reverse]" viewBox="0 0 2400 200" preserveAspectRatio="none">
            <path d="M0,120 C300,60 600,180 1200,80 C1800,0 2100,160 2400,120 L2400,200 L0,200 Z" fill="#E07C3E" fillOpacity="0.15" />
          </svg>
          {/* Small fast wave - light teal */}
          <svg className="absolute -bottom-1 left-0 w-[200%] h-44 md:h-60 animate-[wave_10s_ease-in-out_infinite]" viewBox="0 0 2400 200" preserveAspectRatio="none">
            <path d="M0,140 C200,80 500,180 900,100 C1300,20 1700,160 2400,100 L2400,200 L0,200 Z" fill="#22936F" fillOpacity="0.2" />
          </svg>
          {/* Upper ambient wave strokes */}
          <svg className="absolute top-0 left-0 w-[200%] h-full animate-[wave_22s_ease-in-out_infinite]" viewBox="0 0 2400 600" preserveAspectRatio="none">
            <path d="M0,300 C400,200 800,400 1200,250 C1600,100 2000,350 2400,300" fill="none" stroke="#1A7A5C" strokeWidth="2" strokeOpacity="0.15" />
            <path d="M0,200 C300,280 700,120 1100,250 C1500,380 1900,150 2400,200" fill="none" stroke="#E07C3E" strokeWidth="1.5" strokeOpacity="0.12" />
            <path d="M0,400 C500,320 900,480 1300,350 C1700,220 2100,420 2400,400" fill="none" stroke="#22936F" strokeWidth="1.5" strokeOpacity="0.13" />
          </svg>
          {/* Mid-level flowing wave */}
          <svg className="absolute top-1/3 left-0 w-[200%] h-48 animate-[wave_16s_ease-in-out_infinite_reverse]" viewBox="0 0 2400 200" preserveAspectRatio="none">
            <path d="M0,100 C600,40 900,180 1500,80 C2100,0 2200,140 2400,100 L2400,200 L0,200 Z" fill="#1A7A5C" fillOpacity="0.08" />
          </svg>
        </div>

        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/50 to-transparent z-[1]" />

        <div className="relative z-[2] max-w-7xl mx-auto px-6 py-4 md:py-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-white/70 text-sm uppercase tracking-[0.3em] mb-6"
            >
              Reverse Engineering Poverty
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading text-white leading-tight mb-8"
            >
              Community First.
              <br />
              <span className="text-accent">Opportunity Always.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
            >
              Poverty is engineered. So is the way out. We build the bridge
              between where you are and the life you were meant to live.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href={BOOKING.general}
                className="px-8 py-4 bg-accent text-white font-semibold text-sm uppercase tracking-wider hover:bg-accent-light transition-colors text-center rounded-md"
              >
                {PAUSED ? "Training Updates" : "Enroll in a Program"}
              </Link>
              <Link
                href="/get-involved"
                className="px-8 py-4 border border-white/30 text-white text-sm uppercase tracking-wider hover:bg-white/10 transition-colors text-center rounded-md"
              >
                Partner With Us
              </Link>
            </motion.div>
          </div>

          {/* Metrics Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
          >
            <Link href="/stellar-engine" className="block mb-6 group">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 hover:border-white/40 p-4 transition-all duration-300 flex items-center justify-between rounded-lg">
                <div>
                  <p className="text-accent text-xs uppercase tracking-[0.3em] mb-1">Proven Model</p>
                  <p className="text-white font-heading text-lg group-hover:text-accent transition-colors">
                    The Birthplace of the Stellar Engine
                  </p>
                </div>
                <span className="text-accent text-sm group-hover:text-accent-light transition-colors">&rarr;</span>
              </div>
            </Link>
            {/* Wages Ticker — live counter */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-lg mb-4 text-center">
              <p className="text-4xl md:text-5xl font-heading text-accent mb-1 tabular-nums">
                <WagesTicker />
              </p>
              <p className="text-white/60 text-sm">Cumulative Wages Generated — Live</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {metrics.map((m, i) => (
                <div
                  key={i}
                  className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-lg hover:border-white/30 transition-all duration-300 group"
                >
                  <p className="text-3xl md:text-4xl font-heading text-white mb-2 group-hover:scale-105 transition-transform">
                    <AnimatedCounter value={m.value} prefix={("prefix" in m) ? m.prefix : ""} suffix={m.suffix} />
                  </p>
                  <p className="text-white/60 text-sm">{m.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Photo Carousel */}
      <section className="bg-surface py-1">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection>
            <PhotoCarousel />
          </AnimatedSection>
        </div>
      </section>

      {/* Programs */}
      <section className="py-1">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-4 font-semibold">
              Training Programs
            </p>
            <h2 className="text-3xl md:text-5xl font-heading text-text leading-tight mb-6">
              Your Career <span className="text-primary">Starts Here</span>
            </h2>
            <p className="text-text-light text-lg max-w-3xl mb-6">
              Industry-recognized training programs with hands-on
              experience and direct employment pipelines. Every program
              includes full wraparound support.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid md:grid-cols-3 gap-4">
            {programs.map((p) => (
              <StaggerItem key={p.title}>
                <Link href={p.href} className="block h-full">
                  <div className="bg-white border border-border-light hover:border-primary/30 hover:shadow-lg p-8 transition-all duration-300 h-full group rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[10px] uppercase tracking-[0.2em] bg-primary/10 text-primary px-3 py-1 rounded-full font-semibold">
                        {p.tag}
                      </span>
                      <span className="text-text-light text-xs">{p.duration}</span>
                    </div>
                    <h3 className="text-xl font-heading text-text group-hover:text-primary transition-colors mb-3">
                      {p.title}
                    </h3>
                    <p className="text-text-light text-sm leading-relaxed mb-4">
                      {p.description}
                    </p>
                    <span className="text-primary text-sm uppercase tracking-wider font-semibold group-hover:text-primary-light transition-colors">
                      Learn More &rarr;
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <AnimatedSection delay={0.3} className="text-center mt-6">
            <Link
              href="/programs"
              className="inline-block px-8 py-4 border border-primary text-primary text-sm uppercase tracking-wider hover:bg-primary hover:text-white transition-colors rounded-md font-semibold"
            >
              View All Programs
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Support Services */}
      <section className="py-1 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-4 font-semibold">
              Wraparound Support
            </p>
            <h2 className="text-3xl md:text-5xl font-heading text-text leading-tight mb-6">
              We Remove <span className="text-primary">Every Barrier</span>
            </h2>
            <p className="text-text-light text-lg max-w-3xl mb-6">
              Training is only part of the equation. We provide child care,
              transportation, housing, and re-entry support so nothing stands
              between you and your career.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportServices.map((s) => (
              <StaggerItem key={s.title}>
                <Link href={s.href} className="block h-full">
                  <div className="bg-white border border-border-light hover:border-primary/30 hover:shadow-lg p-8 transition-all duration-300 h-full group rounded-lg">
                    <h3 className="text-lg font-heading text-text group-hover:text-primary transition-colors mb-3">
                      {s.title}
                    </h3>
                    <p className="text-text-light text-sm leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonial Preview */}
      <section className="py-1">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedSection>
            <div className="bg-white border border-border-light rounded-xl p-8 md:p-12 shadow-sm">
              <p className="text-primary text-sm uppercase tracking-[0.3em] mb-6 font-semibold">
                From Our Students
              </p>
              <blockquote className="text-xl md:text-2xl font-heading text-text leading-relaxed mb-6">
                &ldquo;The Mindful Group trained me when no one else would take a chance.
                Real support, and a job waiting on the other side.
                That&apos;s not a program — that&apos;s a pipeline.&rdquo;
              </blockquote>
              <p className="text-primary font-semibold text-sm">
                Program Graduate, CNA Class of 2024
              </p>
              <div className="mt-8">
                <Link href="/testimonials" className="text-primary text-sm uppercase tracking-wider font-semibold hover:text-primary-light transition-colors">
                  Read More Stories &rarr;
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-primary py-1">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedSection>
            <div className="border-l-4 border-accent pl-8 md:pl-12">
              <p className="text-xl md:text-2xl font-heading text-white leading-relaxed mb-6">
                We don&apos;t just build programs — we build people. Every
                student who walks through our doors leaves with more than a
                certificate. They leave with a career, a support system, and
                the confidence to build a life.
              </p>
              <p className="text-accent text-sm uppercase tracking-[0.2em] font-semibold">
                <a href="https://reginald-reed-site.vercel.app" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Reginald Reed Jr.</a> — Founder &amp; Executive Director
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Dual CTA */}
      <section className="py-1">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-4">
            <AnimatedSection direction="left">
              <div className="bg-white border border-border-light hover:shadow-lg p-8 md:p-12 transition-all duration-300 h-full rounded-lg">
                <p className="text-primary text-sm uppercase tracking-[0.3em] mb-4 font-semibold">
                  For Students
                </p>
                <h3 className="text-2xl md:text-3xl font-heading text-text mb-4">
                  Ready to Start Your Career?
                </h3>
                <p className="text-text-light text-sm leading-relaxed mb-8">
                  {PAUSED
                    ? "Training orientations are paused until further notice. Current information about training and orientations is on our booking page."
                    : "Attend an orientation session to learn about our programs, meet our team, and begin your journey. No prerequisites. Just show up ready to change your life."}
                </p>
                <Link
                  href={BOOKING.general}
                  className="inline-block px-8 py-4 bg-accent text-white font-semibold text-sm uppercase tracking-wider hover:bg-accent-light transition-colors rounded-md"
                >
                  {PAUSED ? "Training Updates" : "Book an Orientation"}
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="bg-white border border-border-light hover:shadow-lg p-8 md:p-12 transition-all duration-300 h-full rounded-lg">
                <p className="text-primary text-sm uppercase tracking-[0.3em] mb-4 font-semibold">
                  For Partners &amp; Funders
                </p>
                <h3 className="text-2xl md:text-3xl font-heading text-text mb-4">
                  Invest in What Works
                </h3>
                <p className="text-text-light text-sm leading-relaxed mb-8">
                  525+ trained, 90% graduation rate, 85% job placement.
                  Your investment creates direct, measurable impact in
                  Milwaukee&apos;s most underserved communities.
                </p>
                <Link
                  href="/get-involved"
                  className="inline-block px-8 py-4 bg-primary text-white font-semibold text-sm uppercase tracking-wider hover:bg-primary-light transition-colors rounded-md"
                >
                  Get Involved
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}

export default function Home() {
  return <FallbackHome />;
}
