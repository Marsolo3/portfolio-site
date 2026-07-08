"use client";

import React, { useEffect, useState } from "react";
import { LazyMotion, domMax, m, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
  Mail,
  Award,
  Target,
  Users,
  BarChart3,
  Zap,
  CheckCircle2,
  Globe,
  Monitor,
  Video,
  PieChart,
  Layout,
  MessageSquare,
  ChevronUp,
  ExternalLink,
  Network,
  Handshake,
  Search
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Custom LinkedIn Icon - Memoized for performance
const LinkedInIcon = React.memo(({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
));
LinkedInIcon.displayName = "LinkedInIcon";

const experience = [
  {
    company: "OMD USA – Omnicom Media Group",
    logo: "/Images/image 4.png",
    period: "July 2022 – Present",
    roles: [
      {
        title: "Associate Manager, Digital Media Investment",
        bullets: [
          "Managed multimillion-dollar omnichannel media investments across video, display, social, and search for a Fortune 500 insurance brand.",
          "Analyzed RFPs and high-value sponsorship opportunities to support strategic media investment and placement recommendations.",
          "Collaborated cross-functionally with internal teams to ensure timely media placements, campaign execution, and operational alignment.",
          "Maintained communication across internal stakeholders, media partners, and client teams to support campaign delivery and relationship management.",
          "Presented performance insights and strategic recommendations to leadership and client stakeholders while mentoring a team of media specialists."
        ]
      },
      {
        title: "Senior Associate, Digital Activation Paid Search",
        bullets: [
          "Managed a $70K/month Google paid search budget for an insurance telematics startup.",
          "Increased conversions by 124% and improved cost efficiency by 48% within 3 months through targeted optimizations.",
          "Prepared and presented campaign updates and recommendations to executive stakeholders.",
          "Monitored delivery, identified optimization opportunities, and executed tactical changes to maximize ROI."
        ]
      }
    ]
  },
  {
    company: "Logical Position",
    logo: "/Images/image 3.png",
    period: "Oct 2021 – Mar 2022",
    roles: [
      {
        title: "Business Development, Digital Marketing",
        bullets: [
          "Consulted SMB and eCommerce brands on paid search, paid social, and SEO strategies.",
          "Helped drive a 68% boost in ROAS through conversion optimization and strategic recommendations.",
          "Maintained a 30% close rate by building trust and translating data into clear action plans."
        ]
      }
    ]
  },
  {
    company: "GoSite Inc.",
    logo: "/Images/image 2.png",
    period: "Mar 2020 – Mar 2021",
    roles: [
      {
        title: "Sr. Sales Development Representative & Growth Marketing Associate",
        bullets: [
          "Contributed over $150K in sales revenue through outbound strategy and lead nurturing in a SaaS environment.",
          "Used CRM and digital marketing strategy to improve organic traffic and lead generation.",
          "Built targeted HubSpot email campaigns that increased CTR by 38%.",
          "Led a team of 3 while balancing sales and growth marketing priorities."
        ]
      }
    ]
  }
];

const certifications = [
  { provider: "Google:", details: "Display Ads, Search Ads, DV360, Amazon DSP" },
  { provider: "HubSpot Academy:", details: "Content Marketing, Email Marketing, Sales Software, Marketing Software" },
  { provider: "LinkedIn Learning:", details: "Prompt Engineering for Generative AI, AI for Digital Marketers, Excel and AI" },
  { provider: "Other:", details: "Prisma Media Ocean, Meta Ads" }
];

const highlights = [
  {
    title: "Omnichannel Media",
    description: "Search, Social, Video, Programmatic",
    icon: Network
  },
  {
    title: "Client Partnerships",
    description: "Relationship-Driven Strategy & Communication",
    icon: Handshake
  },
  {
    title: "Campaign Leadership",
    description: "Cross-Functional Planning & Execution",
    icon: Users
  },
  {
    title: "Performance Insights",
    description: "Optimization, Reporting & Growth Recommendations",
    icon: BarChart3
  }
];

const strengths = [
  { name: "Omni-Channel Media", icon: Globe },
  { name: "Digital Strategy & Investment", icon: PieChart },
  { name: "Programmatic", icon: Layout },
  { name: "Paid Search", icon: Target },
  { name: "Social & Video", icon: Video },
  { name: "Budget Management", icon: BarChart3 },
  { name: "Client Leadership & Communication", icon: Users },
  { name: "Cross-Functional Collaboration", icon: MessageSquare },
  { name: "Campaign Optimization", icon: Zap },
  { name: "Performance Reporting", icon: Monitor },
  { name: "SEO", icon: Search }
];

// Optimized Reveal component with faster timings
function Reveal({ children, width = "fit-content" }: { children: React.ReactNode; width?: "fit-content" | "100%" }) {
  return (
    <div style={{ position: "relative", width, overflow: "hidden" }}>
      <m.div
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}
      >
        {children}
      </m.div>
    </div>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 30;
      const isScrollTopVisible = window.scrollY > 400;

      setScrolled((prev) => prev !== isScrolled ? isScrolled : prev);
      setShowScrollTop((prev) => prev !== isScrollTopVisible ? isScrollTopVisible : prev);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <LazyMotion features={domMax}>
      <div className="min-h-screen bg-[#F8FAFC] selection:bg-blue-100 selection:text-blue-900 scroll-smooth">
        {/* Navbar */}
        <nav
          className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 md:py-6",
            scrolled ? "py-3 md:py-4" : "py-4 md:py-6"
          )}
        >
          <div className="container mx-auto px-4 sm:px-6">
            <div className={cn(
              "mx-auto max-w-2xl px-5 md:px-6 py-2.5 md:py-3 flex items-center justify-between rounded-full border transition-all duration-300 shadow-xl",
              scrolled
                ? "bg-white/70 backdrop-blur-xl border-slate-200/50 shadow-black/5"
                : "bg-white/10 backdrop-blur-xl border-white/10 shadow-black/20"
            )}>
              <a href="#" className="transition-all hover:scale-105 active:scale-95 shrink-0">
                <Logo scrolled={scrolled} />
              </a>
              <div className="flex gap-5 md:gap-8 items-center">
                <a
                  href="#experience"
                  className={cn(
                    "text-[13px] md:text-sm font-bold transition-all hover:scale-105 active:scale-95",
                    scrolled ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
                  )}
                >
                  Experience
                </a>
                <a
                  href="#contact"
                  className={cn(
                    "text-[13px] md:text-sm font-bold transition-all hover:scale-105 active:scale-95",
                    scrolled ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
                  )}
                >
                  Contact
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#030712] pb-24 pt-32 md:pt-48 md:pb-32 lg:pb-40 lg:pt-56">
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <m.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.2, 0.3, 0.2],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -left-1/4 top-0 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[120px] will-change-transform"
            />
            <m.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -right-1/4 bottom-0 h-[600px] w-[600px] rounded-full bg-cyan-600/5 blur-[120px] will-change-transform"
            />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay" />
          </div>

          <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
            <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="max-w-3xl">
                <m.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/20 px-3.5 py-1.5 backdrop-blur-sm shadow-inner"
                >
                  <m.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.4)]"
                  />
                  <span className="text-[10px] md:text-xs font-bold tracking-[0.1em] uppercase text-blue-200">
                    5+ years of Agency Experience
                  </span>
                </m.div>

                <m.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-white"
                >
                  Building growth across media, strategy, and execution.
                </m.h1>

                <m.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="mt-8 text-base leading-relaxed text-slate-400 md:text-xl md:leading-relaxed max-w-2xl"
                >
                  Results-driven media professional with 4+ years of agency experience managing multimillion-dollar omni-channel campaigns across search, social, video, and programmatic.
                </m.p>

                <m.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="mt-10 flex flex-col sm:flex-row gap-4"
                >
                  <a
                    href="#experience"
                    className="group flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-slate-950 transition-all hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto"
                  >
                    View Experience
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#contact"
                    className="group flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/10 active:scale-[0.98] w-full sm:w-auto"
                  >
                    Contact Me
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </m.div>
              </div>

              <m.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                {highlights.map((item, idx) => (
                  <m.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + idx * 0.05 }}
                    className={cn(
                      "relative overflow-hidden backdrop-blur-xl border group flex flex-col rounded-[2.5rem] p-8 transition-all duration-500",
                      idx === 0
                        ? "bg-blue-600/10 border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.15)]"
                        : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                    )}
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className={cn(
                          "p-3 rounded-full border transition-all duration-500",
                          idx === 0 ? "bg-blue-600/20 border-blue-400/50 text-blue-300" : "bg-white/5 border-white/10 text-blue-400 group-hover:scale-110"
                        )}>
                          <item.icon className="h-6 w-6" />
                        </div>
                      </div>

                      <div className="w-8 h-1 bg-blue-500 rounded-full mb-6 opacity-80" />

                      <div className="text-xl font-bold text-white sm:text-2xl tracking-tight leading-tight mb-4">
                        {item.title}
                      </div>
                      <div className="text-sm leading-relaxed text-slate-400 font-medium">
                        {item.description}
                      </div>
                    </div>
                  </m.div>
                ))}
              </m.div>
            </div>
          </div>
        </section>

        {/* Summary Section */}
        <section className="bg-white py-20 md:py-32 border-t border-slate-100 relative overflow-hidden">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
            <div className="grid gap-10 md:grid-cols-2 lg:items-start">
              <Reveal width="100%">
                <div className="group rounded-[2.5rem] border border-slate-200 bg-white p-8 md:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.02)] transition-all hover:shadow-[0_30px_60px_rgba(0,0,0,0.04)]">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold tracking-widest uppercase mb-8">
                    <Award className="h-3.5 w-3.5" />
                    Executive Summary
                  </div>
                  <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl leading-[1.1]">
                    Built for <span className="text-blue-600">business impact.</span>
                  </h2>
                  <p className="mt-6 text-lg leading-relaxed text-slate-600 font-medium">
                    I bring experience across media investment, campaign strategy, and performance marketing within large agency and growth-focused environments.
                  </p>
                  <p className="mt-4 text-lg leading-relaxed text-slate-600 font-medium">
                    Focused on combining analytics, communication, and execution to drive measurable business outcomes.
                  </p>
                  <div className="mt-10 space-y-3">
                    {[
                      "Omnichannel Campaign Strategy",
                      "Client Communication & Leadership",
                      "Performance Insights & Optimization"
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3 text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-blue-500" />
                        <span className="font-semibold text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal width="100%">
                <div className="rounded-[2.5rem] border border-slate-200 bg-slate-50/50 p-8 md:p-12">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold tracking-widest uppercase mb-8">
                    <Zap className="h-3.5 w-3.5" />
                    Core Strengths
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {strengths.map((skill) => (
                      <div
                        key={skill.name}
                        className="group flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-[13px] font-bold text-slate-700 transition-all hover:border-blue-400 hover:text-blue-700 cursor-default"
                      >
                        <skill.icon className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                        {skill.name}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="bg-[#F8FAFC] py-20 md:py-32 relative">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
            <div className="mb-16 text-center max-w-2xl mx-auto">
              <Reveal width="100%">
                <div className="text-[10px] font-black tracking-[0.3em] text-blue-600 uppercase mb-3">
                  Professional Journey
                </div>
                <h2 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
                  Experience Timeline
                </h2>
              </Reveal>
            </div>

            <div className="relative space-y-12 before:absolute before:left-0 md:before:left-1/2 before:top-0 before:h-full before:w-px before:bg-slate-200 before:-translate-x-1/2">
              {experience.map((company, idx) => (
                <Reveal key={company.company} width="100%">
                  <div className={cn(
                    "relative group flex flex-col md:flex-row gap-10 md:items-center",
                    idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  )}>
                    <div className="absolute left-0 md:left-1/2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-[3px] border-blue-600 z-10 -translate-x-1/2" />

                    <div className="w-full md:w-1/2">
                      <div className={cn(
                        "rounded-[2rem] border border-slate-200 bg-white p-7 md:p-10 shadow-sm transition-all hover:border-blue-100",
                        idx % 2 === 0 ? "md:text-right" : "md:text-left"
                      )}>
                        <div className={cn(
                          "flex flex-col gap-1.5 mb-8 pb-8 border-b border-slate-100",
                          idx % 2 === 0 ? "md:items-end" : "md:items-start"
                        )}>
                          <h3 className="text-2xl font-black text-slate-900">
                            {company.company}
                          </h3>
                          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-slate-100 text-[9px] font-black tracking-widest text-slate-500 uppercase">
                            {company.period}
                          </div>
                        </div>

                        <div className="space-y-10">
                          {company.roles.map((role) => (
                            <div key={role.title} className="text-left">
                              <h4 className="text-base font-bold text-blue-700 flex items-center gap-2">
                                <ChevronRight className="h-3.5 w-3.5 flex-none" />
                                {role.title}
                              </h4>
                              <ul className="mt-5 space-y-3.5">
                                {role.bullets.map((bullet, bIdx) => (
                                  <li key={bIdx} className="flex items-start gap-3.5 text-slate-600">
                                    <div className="mt-2 h-1 w-1 flex-none rounded-full bg-blue-600/30" />
                                    <p className="text-[14px] leading-relaxed">
                                      {bullet}
                                    </p>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="hidden md:flex w-1/2 items-center justify-center p-8 lg:p-12">
                      <m.img
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        src={company.logo}
                        alt={`${company.company} logo`}
                        className={cn(
                          "w-auto object-contain transition-transform duration-500",
                          company.company === "Logical Position"
                            ? "h-40 md:h-56 lg:h-72 scale-125 hover:scale-150"
                            : "h-12 md:h-16 lg:h-20 hover:scale-105"
                        )}
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certs */}
        <section className="bg-slate-50 py-20 md:py-32">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
            <div className="grid gap-10 md:grid-cols-2">
              <Reveal width="100%">
                <div className="h-full rounded-[2.5rem] bg-[#030712] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/20 text-blue-400 text-[10px] font-bold tracking-widest uppercase mb-8">
                      <Award className="h-3.5 w-3.5" />
                      Certifications
                    </div>
                    <div className="grid gap-3.5 mt-6">
                      {certifications.map((cert) => (
                        <div
                          key={cert.provider}
                          className="flex items-center gap-3.5 rounded-xl border border-white/5 bg-white/5 p-5 text-sm text-slate-300 transition-all hover:bg-white/10 hover:text-white"
                        >
                          <div className="h-1.5 w-1.5 flex-none rounded-full bg-blue-500" />
                          <div>
                            <span className="font-bold text-white">{cert.provider}</span> {cert.details}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal width="100%">
                <div className="h-full flex flex-col justify-between rounded-[2.5rem] border border-slate-200 bg-white p-8 md:p-12 shadow-sm">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold tracking-widest uppercase mb-8">
                      <Globe className="h-3.5 w-3.5" />
                      Education
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      <h3 className="text-2xl font-black text-slate-900 md:text-3xl">
                        San Diego State University
                      </h3>
                      <img
                        src="/Images/image 1.png"
                        alt="SDSU Logo"
                        className="h-16 w-auto object-contain transition-transform hover:scale-105"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-2.5 text-slate-500 font-bold text-sm">
                      <div className="w-6 h-px bg-slate-200" />
                      Graduated May 2020
                    </div>

                    <div className="mt-10 rounded-[1.5rem] bg-slate-50 p-8 border border-slate-100">
                      <p className="text-lg font-black text-slate-900 leading-tight">
                        Bachelor of Science in Business Administration; Marketing
                      </p>
                      <div className="mt-6 pt-6 border-t border-slate-200 space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Activities</p>
                        <div className="space-y-1.5">
                          <p className="text-base text-slate-700 font-bold">
                            SDSU American Marketing Association
                          </p>
                          <div className="flex items-center gap-2.5 text-slate-600 italic">
                            <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                            <span>Sponsorship & Fundraising Director</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Footer / Contact */}
        <section id="contact" className="bg-[#030712] py-20 md:py-40 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
            <div className="max-w-4xl mx-auto text-center">
              <Reveal width="100%">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-bold tracking-widest uppercase mb-10">
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  Let&apos;s Connect
                </div>
                <h2 className="text-4xl font-black tracking-tight text-white md:text-7xl leading-[1.1] mb-10">
                  Let&apos;s <span className="text-blue-500 italic">Connect</span>
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto md:text-xl leading-relaxed font-medium">
                  Combining strategic thinking, digital growth, and collaborative execution.
                </p>

                <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">
                  <a
                    href="mailto:mattrangel.nv@gmail.com"
                    className="group relative overflow-hidden rounded-xl bg-white px-8 py-4 text-base font-black text-slate-900 transition-all hover:scale-105 active:scale-95"
                  >
                    <span className="relative flex items-center gap-2.5">
                      <Mail className="h-4.5 w-4.5" />
                      mattrangel.nv@gmail.com
                    </span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/mattrangel7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-xl border border-white/20 bg-white/5 px-8 py-4 text-base font-black text-white backdrop-blur-sm transition-all hover:bg-white/10 active:scale-95"
                  >
                    <span className="relative flex items-center gap-2.5">
                      <LinkedInIcon className="h-4.5 w-4.5 text-blue-400" />
                      LinkedIn
                      <ExternalLink className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all" />
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Professional Footer */}
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 md:px-10 mt-24 md:mt-48 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 pb-10">
            <div className="flex flex-col gap-5">
              <Logo light className="scale-100 origin-left" />
              <p className="text-slate-500 max-w-xs text-xs leading-relaxed">
                Strategic media professional specializing in high-impact digital investment and performance marketing.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-5">
              <div className="flex gap-7">
                <a href="https://www.linkedin.com/in/mattrangel7" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors"><LinkedInIcon className="h-5 w-5" /></a>
                <a href="mailto:mattrangel.nv@gmail.com" className="text-slate-500 hover:text-white transition-colors"><Mail className="h-5 w-5" /></a>
              </div>
              <p className="text-slate-600 text-[10px] font-bold tracking-widest uppercase">
                © 2026 MATT RANGEL PORTFOLIO.
              </p>
            </div>
          </div>
        </section>

        {/* Scroll to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <m.button
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 15 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] p-3.5 md:p-4 rounded-full bg-blue-600 text-white shadow-2xl shadow-blue-500/40 hover:bg-blue-700 hover:scale-110 active:scale-90 transition-all group cursor-pointer"
            >
              <ChevronUp className="h-5 w-5 md:h-6 md:h-6 group-hover:-translate-y-1 transition-transform" />
            </m.button>
          )}
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
}

// Sub-component for Logo styling - Memoized
const Logo = React.memo(({ className, light = false, scrolled = false }: { className?: string; light?: boolean; scrolled?: boolean }) => {
  return (
    <div className={cn("flex items-center gap-2 md:gap-3", className)}>
      <div className={cn(
        "relative flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-lg md:rounded-xl transition-all duration-300",
        light
          ? "bg-white text-blue-600 shadow-xl shadow-white/10"
          : scrolled
            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
            : "bg-white/10 backdrop-blur-md text-white border border-white/20"
      )}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4.5 w-4.5 md:h-6 md:w-6"
        >
          <path d="M4 20V4l8 10 8-10v16" />
        </svg>
        <div className="absolute -right-0.5 -top-0.5 md:-right-1 md:-top-1 h-2 w-2 md:h-3 md:w-3 rounded-full border-2 border-[#030712] bg-cyan-400" />
      </div>
      <span className={cn(
        "text-xl font-black tracking-tighter transition-colors duration-300",
        light ? "text-white" : scrolled ? "text-slate-900" : "text-white"
      )}>
        Matt Rangel<span className="text-blue-500">.</span>
      </span>
    </div>
  );
});
Logo.displayName = "Logo";
