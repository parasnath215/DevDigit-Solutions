"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const steps = [
  {
    n: "01",
    title: "Discovery",
    headline: "We listen\nbefore we\nthink.",
    body: "Every engagement starts with deep listening. We map your business model, audience psychology, competitive landscape, and growth ambitions — so that every design and engineering decision is rooted in commercial reality.",
    bullets: ["Brand & market audit", "Stakeholder interviews", "Competitor teardown", "KPI alignment workshop"],
    color: "#3b82f6",
    light: "rgba(59,130,246,0.08)",
    side: "left",
  },
  {
    n: "02",
    title: "Strategy",
    headline: "Clarity is\nthe rarest\ndeliverable.",
    body: "We synthesise research into a tight strategic blueprint — positioning, architecture, messaging hierarchy, and channel mix. You receive a concrete roadmap before a single pixel is pushed.",
    bullets: ["Positioning & messaging", "Information architecture", "Tech stack recommendation", "Phased roadmap"],
    color: "#6366f1",
    light: "rgba(99,102,241,0.08)",
    side: "right",
  },
  {
    n: "03",
    title: "Design",
    headline: "Craft at\nevery\nresolution.",
    body: "Design at DevDigit is not decoration — it is problem-solving made visible. We prototype in high fidelity, test with real users, and iterate until every interaction feels inevitable.",
    bullets: ["Wireframes & user flows", "High-fidelity UI design", "Motion & interaction design", "Usability testing"],
    color: "#06b6d4",
    light: "rgba(6,182,212,0.08)",
    side: "left",
  },
  {
    n: "04",
    title: "Build",
    headline: "Code that\nscales with\nyou.",
    body: "Our engineers work in the same design tools as our designers — the handoff gap does not exist here. We ship production-ready code with automated testing, CI/CD pipelines, and zero compromises on performance.",
    bullets: ["Next.js / React frontend", "API design & integration", "Automated QA testing", "Performance budgets"],
    color: "#8b5cf6",
    light: "rgba(139,92,246,0.08)",
    side: "right",
  },
  {
    n: "05",
    title: "Launch",
    headline: "Launch is\nnot the\nfinish line.",
    body: "We orchestrate every detail of go-live — staging environments, load testing, SEO redirects, analytics instrumentation — then stand alongside you for the critical first 30 days.",
    bullets: ["Pre-launch QA checklist", "Analytics & tag setup", "Staged rollout plan", "30-day support sprint"],
    color: "#f59e0b",
    light: "rgba(245,158,11,0.08)",
    side: "left",
  },
  {
    n: "06",
    title: "Grow",
    headline: "Data\ndrives\nevery next.",
    body: "Post-launch we run continuous improvement cycles — A/B tests, performance monitoring, conversion optimisation, and quarterly strategy reviews that compound your results over time.",
    bullets: ["CRO & A/B testing", "Monthly performance reports", "Quarterly strategy review", "Ongoing retainer option"],
    color: "#10b981",
    light: "rgba(16,185,129,0.08)",
    side: "right",
  },
];

const tools = [
  { name: "Figma",       cat: "Design" },
  { name: "Next.js",     cat: "Frontend" },
  { name: "TypeScript",  cat: "Frontend" },
  { name: "Vercel",      cat: "Deploy" },
  { name: "Framer",      cat: "Motion" },
  { name: "Sanity",      cat: "CMS" },
  { name: "Stripe",      cat: "Payments" },
  { name: "GA4",         cat: "Analytics" },
  { name: "Hotjar",      cat: "Research" },
  { name: "Linear",      cat: "PM" },
  { name: "Notion",      cat: "Docs" },
  { name: "Loom",        cat: "Async" },
];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most website projects take 6–10 weeks from kickoff to launch. Larger applications or full brand + build engagements run 12–16 weeks. We always publish a detailed timeline in the proposal.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes — about 40% of our work is with Series A and pre-seed companies. We know how to move fast and prioritise ruthlessly when runway is finite.",
  },
  {
    q: "What does the retainer model look like?",
    a: "Retainers start at a fixed monthly block of hours covering design iterations, development updates, CRO experiments, and strategy sessions. We scope it to your current growth stage.",
  },
  {
    q: "Can we join mid-way if we already have designs?",
    a: "Absolutely. We frequently onboard at the Build or Launch phase, and we will always audit what exists before starting to ensure quality and consistency.",
  },
];

/* ─────────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────────── */

function ProcessHero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  const wordVariants = {
    hidden: { y: 90, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
  };

  const statVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, delay: 0.6 + i * 0.1, ease: "easeOut" },
    }),
  };

  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY    = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY  = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity= useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // GSAP word-by-word 3D reveal
  useEffect(() => {
    if (!titleRef.current) return;
    const words = titleRef.current.querySelectorAll(".word");
    gsap.fromTo(
      words,
      { y: 100, opacity: 0, skewY: 8 },
      { y: 0, opacity: 1, skewY: 0, stagger: 0.09, duration: 1.1, ease: "expo.out", delay: 0.3 }
    );
  }, []);


  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-0 lg:px-0 xl:px-0 pt-0 pb-8 overflow-hidden"
      style={{ background: "#f7f8fc" }}
    >
      {/* Large watermark number */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 font-display font-black select-none pointer-events-none"
        style={{
          fontSize: "clamp(14rem,25vw,22rem)",
          color: "rgba(59,130,246,0.04)",
          lineHeight: 1,
          letterSpacing: "-0.05em",
        }}
      >
        PRO
      </div>

      {/* Horizontal rule top */}
      <motion.div
        className="absolute top-0 left-0 w-full h-px"
        style={{ background: "linear-gradient(90deg, rgba(59,130,246,0.4), rgba(99,102,241,0.2), transparent)" }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Hero content */}
      <motion.div
        className="relative z-10 flex-1 flex flex-col justify-center px-6 lg:px-20 pt-20 pb-10"
        style={{ y: textY, opacity }}
      >
        {/* Badge */}
        <motion.div className="mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase"
            style={{
              background: "rgba(0,212,255,0.1)",
              border: "1px solid rgba(0,212,255,0.35)",
              color: "#00d4ff",
              boxShadow: "0 0 25px rgba(0,212,255,0.2)",
            }}
          >
            Know how we build
          </span>
        </motion.div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="font-display font-black leading-[0.95] mb-6 overflow-hidden"
          style={{ fontSize: "clamp(2.8rem,8vw,6.5rem)" }}
        >
          {["Our", "Process"].map((word, wi) => (
            <div key={wi} className="block overflow-hidden">
              <span
                className="word inline-block opacity-0"
                style={
                  wi === 1
                    ? {
                        background: "linear-gradient(135deg,#00d4ff,#4f8fff)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        // filter: "drop-shadow(0 0 25px rgba(0,212,255,0.5))",
                      }
                    : wi === 2
                    ? {
                        background: "linear-gradient(135deg,#a855f7,#f472b6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }
                    : { color: "#0f1623" }
                }
              >
                {word}
              </span>
            </div>
          ))}
        </h1>

        {/* Subline */}
        <motion.p
          className="text-lg text-gray-500 max-w-lg mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          Six phases. No shortcuts. A repeatable system built from hundreds of projects — refined until every step produces measurable results<span className="font-semibold text-gray-700"></span>.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="flex flex-wrap gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
        >
          <motion.button
            className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold"
            style={{
              background: "rgba(255,255,255,0.55)", backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.8)", color: "#374151",
              boxShadow: "0 4px 20px rgba(100,120,180,0.1)",
            }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Schedule a Call
          </motion.button>
        </motion.div>

        
      </motion.div>

      
    </section>
  );
}

/* ─────────────────────────────────────────────
   STEP CARD COMPONENT
───────────────────────────────────────────── */

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const isLeft = step.side === "left";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const numVariants = {
    hidden: { opacity: 0, scale: 0.5, rotate: isLeft ? -20 : 20 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] },
    },
  };

  const wordVariants = {
    hidden: { y: 70, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
  };

  const contentVariants = {
    hidden: { x: isLeft ? -50 : 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const bulletVariants = {
    hidden: { x: isLeft ? -30 : 30, opacity: 0 },
    visible: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" },
    }),
  };

  const cardVariants = {
    hidden: { boxShadow: "0 0 0 1px rgba(0,0,0,0.06), 0 4px 20px rgba(0,0,0,0.04)" },
    visible: {
      boxShadow: `0 0 0 1px ${step.color}22, 0 20px 60px ${step.color}12`,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-20 px-10 lg:px-20 xl:px-28 ${index % 2 !== 0 ? "lg:dir-rtl" : ""}`}
      style={{ borderTop: "1px solid rgba(15,22,35,0.06)" }}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {/* Number watermark */}
      <motion.div
        className="absolute font-display font-black select-none pointer-events-none"
        style={{
          fontSize: "clamp(8rem,18vw,16rem)",
          color: step.light,
          lineHeight: 1,
          letterSpacing: "-0.05em",
          top: "50%",
          [isLeft ? "right" : "left"]: "5%",
          transform: "translateY(-50%)",
        }}
        variants={numVariants}
      >
        {step.n}
      </motion.div>

      {/* Text side */}
      <div className={isLeft ? "lg:order-1" : "lg:order-2"}>
        <motion.p
          className="text-xs font-semibold tracking-[0.25em] uppercase mb-4"
          style={{ color: step.color }}
          variants={contentVariants}
        >
          {step.n} — {step.title}
        </motion.p>

        <h2
          className="font-display font-black leading-none mb-6 overflow-hidden"
          style={{ fontSize: "clamp(2.5rem,5.5vw,5rem)", letterSpacing: "-0.03em", color: "#0f1623" }}
        >
          {step.headline.split("\n").map((line, li) => (
            <motion.span
              key={li}
              custom={li}
              variants={wordVariants}
              className="block"
            >
              {line}
            </motion.span>
          ))}
        </h2>

        <motion.div
          className="h-px mb-6"
          style={{ background: `linear-gradient(90deg, ${step.color}, transparent)`, maxWidth: 120 }}
          variants={contentVariants}
        />

        <motion.p
          className="text-base leading-relaxed mb-8"
          style={{ color: "#4a5568", maxWidth: 460 }}
          variants={contentVariants}
        >
          {step.body}
        </motion.p>

        <ul className="space-y-3">
          {step.bullets.map((b, i) => (
            <motion.li
              key={b}
              custom={i}
              variants={bulletVariants}
              className="flex items-center gap-3"
            >
              <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: step.color }} />
              <span className="text-sm font-medium" style={{ color: "#374151" }}>{b}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Visual card side */}
      <motion.div
        className={`relative ${isLeft ? "lg:order-2" : "lg:order-1"}`}
        variants={cardVariants}
      >
        <div
          className="rounded-3xl p-10 relative overflow-hidden transition-all duration-700"
          style={{ background: step.light, border: "1px solid rgba(0,0,0,0.06)" }}
        >
          <p
            className="font-display font-black leading-none select-none"
            style={{ fontSize: "clamp(5rem,10vw,9rem)", color: `${step.color}20`, letterSpacing: "-0.04em" }}
          >
            {step.title}
          </p>
          <motion.div
            className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-sm"
            style={{ background: step.color, color: "white", boxShadow: `0 8px 24px ${step.color}44` }}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {step.n}
          </motion.div>
          <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={`g-${index}`} width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke={step.color} strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#g-${index})`} />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProcessSteps() {
  return (
    <section style={{ background: "#f7f8fc" }}>
      {steps.map((step, i) => (
        <StepCard key={step.n} step={step} index={i} />
      ))}
    </section>
  );
}

/* ─────────────────────────────────────────────
   TOOLS SECTION
───────────────────────────────────────────── */

function ToolsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const wordVariants = {
    hidden: { y: 80, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
  };

  const textVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const rowVariants = {
    hidden: { x: (i: number) => i % 2 === 0 ? -60 : 60, opacity: 0 },
    visible: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: { duration: 0.9, delay: i * 0.15, ease: "easeOut" },
    }),
  };

  const chipVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, delay: i * 0.03, ease: [0.34, 1.56, 0.64, 1] },
    }),
  };

  const rows = [tools.slice(0, 4), tools.slice(4, 8), tools.slice(8)];

  return (
    <section
      ref={ref}
      className="px-10 lg:px-20 xl:px-28 py-28"
      style={{ background: "#ffffff", borderTop: "1px solid rgba(15,22,35,0.06)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="overflow-hidden mb-4">
          {["The tools", "we trust."].map((w, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={wordVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="font-display font-black block leading-none"
              style={{ fontSize: "clamp(2.8rem,6vw,5.5rem)", letterSpacing: "-0.03em", color: "#0f1623" }}
            >
              {w}
            </motion.span>
          ))}
        </div>

        <motion.p
          variants={textVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-base leading-relaxed mb-16"
          style={{ color: "#4a5568", maxWidth: 480 }}
        >
          A curated stack chosen for performance, reliability, and developer experience — not trend-chasing.
        </motion.p>

        <div className="space-y-4">
          {rows.map((row, ri) => (
            <motion.div
              key={ri}
              custom={ri}
              //variants={rowVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className={`flex flex-wrap gap-3 ${ri % 2 !== 0 ? "justify-end" : ""}`}
            >
              {row.map((tool, ti) => (
                <motion.div
                  key={tool.name}
                  custom={ri * 4 + ti}
                  variants={chipVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="group flex items-center gap-3 px-5 py-3 rounded-2xl cursor-default transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "rgba(247,248,252,1)",
                    border: "1px solid rgba(15,22,35,0.08)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  }}
                  whileHover={{
                    boxShadow: "0 8px 30px rgba(59,130,246,0.12)",
                    borderColor: "rgba(59,130,246,0.25)",
                  }}
                >
                  <span className="font-display font-bold text-sm" style={{ color: "#0f1623" }}>{tool.name}</span>
                  <span
                    className="text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(59,130,246,0.08)", color: "#3b82f6" }}
                  >
                    {tool.cat}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   TIMELINE SECTION
───────────────────────────────────────────── */

function TimelineSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const spineScale = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  const weeks = [
    { week: "Week 1–2",  label: "Discovery & Strategy",     col: "#3b82f6" },
    { week: "Week 3–4",  label: "Architecture & Wireframes", col: "#6366f1" },
    { week: "Week 4–6",  label: "Visual Design",             col: "#06b6d4" },
    { week: "Week 5–8",  label: "Development",               col: "#8b5cf6" },
    { week: "Week 8–9",  label: "QA & Testing",              col: "#f59e0b" },
    { week: "Week 10",   label: "Launch",                    col: "#10b981" },
  ];

  const headingVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: (i: number) => ({
      opacity: 1,
      transition: { delay: i * 0.15, duration: 0.6 },
    }),
  };

  const dotVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
    },
  };

  const contentVariants = {
    hidden: (isLeft: boolean) => ({ x: isLeft ? -60 : 60, opacity: 0 }),
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      className="px-10 lg:px-20 xl:px-28 py-28"
      style={{ background: "#f7f8fc", borderTop: "1px solid rgba(15,22,35,0.06)" }}
    >
      <motion.p
        variants={headingVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
        style={{ color: "#3b82f6" }}
      >
        Typical Timeline
      </motion.p>
      <motion.h2
        variants={headingVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="font-display font-black leading-none mb-20"
        style={{ fontSize: "clamp(2.5rem,5vw,4.5rem)", letterSpacing: "-0.03em", color: "#0f1623" }}
      >
        From kickoff<br />to live.
      </motion.h2>

      <div className="relative max-w-3xl mx-auto">
        {/* Spine */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
          style={{
            background: "linear-gradient(to bottom, rgba(59,130,246,0.5), rgba(16,185,129,0.3))",
            scaleY: spineScale,
            transformOrigin: "top",
          }}
        />

        <div className="space-y-16">
          {weeks.map((w, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={w.week}
                custom={i}
                variants={itemVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="relative grid grid-cols-2 gap-8 items-center"
              >
                {/* Left content */}
                <motion.div
                  custom={isLeft}
                  variants={contentVariants}
                  className={`${isLeft ? "text-right" : "lg:order-2 text-left"}`}
                >
                  <div
                    className="inline-block rounded-2xl px-5 py-4"
                    style={{
                      background: "rgba(255,255,255,0.8)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255,255,255,0.9)",
                      boxShadow: `0 4px 24px ${w.col}12`,
                    }}
                  >
                    <p className="font-display font-black text-xl mb-1" style={{ color: "#0f1623" }}>{w.label}</p>
                    <p className="text-xs uppercase tracking-widest" style={{ color: w.col }}>{w.week}</p>
                  </div>
                </motion.div>

                {/* Center dot */}
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2"
                  variants={dotVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                >
                  <div
                    className="w-4 h-4 rounded-full border-2 border-white"
                    style={{ background: w.col, boxShadow: `0 0 0 4px ${w.col}22, 0 0 20px ${w.col}44` }}
                  />
                </motion.div>

                {/* Week label */}
                <div className={`${isLeft ? "lg:order-2" : "text-right"}`}>
                  <p className="text-sm font-medium" style={{ color: "#8896a8" }}>{w.week}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FAQ SECTION
───────────────────────────────────────────── */

function FAQSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const wordVariants = {
    hidden: { y: 70, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, delay: i * 0.12, ease: "easeOut" },
    }),
  };

  return (
    <section
      ref={ref}
      className="px-10 lg:px-20 xl:px-28 py-28"
      style={{ background: "#ffffff", borderTop: "1px solid rgba(15,22,35,0.06)" }}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <div className="overflow-hidden">
            {["Common", "questions,", "honest answers."].map((w, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="font-display font-black block leading-tight"
                style={{ fontSize: "clamp(2.2rem,4.5vw,4rem)", letterSpacing: "-0.03em", color: "#0f1623" }}
              >
                {w}
              </motion.span>
            ))}
          </div>
          <motion.p
            className="mt-8 text-base leading-relaxed"
            style={{ color: "#4a5568" }}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            Still have questions? Send us a message — we reply within 2 hours on business days.
          </motion.p>
          <motion.button
            className="mt-8 px-7 py-3.5 rounded-2xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-all"
            style={{ letterSpacing: "0.02em" }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start a conversation
          </motion.button>
        </div>

        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={itemVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="py-7 border-b"
              style={{ borderColor: "rgba(15,22,35,0.06)" }}
            >
              <p className="font-display font-bold text-lg mb-3" style={{ color: "#0f1623" }}>{faq.q}</p>
              <p className="text-base leading-relaxed" style={{ color: "#4a5568" }}>{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   CTA SECTION
───────────────────────────────────────────── */

function ProcessCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const wordVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.9, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
  };

  return (
    <section
      ref={ref}
      className="px-10 lg:px-20 xl:px-28 py-32 relative overflow-hidden"
      style={{ background: "#0f1623" }}
    >
      {/* Soft blue radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(59,130,246,0.12) 0%, transparent 60%)" }}
      />

      <motion.div
        className="h-px mb-16"
        style={{ background: "linear-gradient(90deg, rgba(59,130,246,0.6), rgba(99,102,241,0.3), transparent)", maxWidth: 400 }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      <div className="overflow-hidden mb-6">
        {["Ready to", "start?"].map((w, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={wordVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="font-display font-black block leading-none"
            style={{
              fontSize: "clamp(4rem,10vw,9rem)",
              letterSpacing: "-0.04em",
              color: i === 1 ? "transparent" : "#f7f8fc",
              WebkitTextStroke: i === 1 ? "1.5px rgba(247,248,252,0.4)" : undefined,
            }}
          >
            {w}
          </motion.span>
        ))}
      </div>

      <motion.p
        className="text-lg leading-relaxed mb-10"
        style={{ color: "rgba(247,248,252,0.5)", maxWidth: 440 }}
        initial={{ y: 40, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        Tell us about your project and we'll respond with a tailored proposal within 48 hours.
      </motion.p>

      <div className="flex flex-wrap gap-4">
        <motion.button
          className="px-8 py-4 rounded-2xl font-bold text-sm bg-blue-600 text-white hover:bg-blue-700 transition-all"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Book a discovery call
        </motion.button>
        <motion.button
          className="px-8 py-4 rounded-2xl font-bold text-sm transition-all"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "rgba(247,248,252,0.7)",
          }}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.12)" }}
          whileTap={{ scale: 0.95 }}
        >
          Send us a brief
        </motion.button>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE EXPORT
───────────────────────────────────────────── */

export default function ProcessPage() {
  return (
    <div className="min-h-screen">
      <ProcessHero />
      <ProcessSteps />
      <TimelineSection />
      <ToolsSection />
      <FAQSection />
      <ProcessCTA />
    </div>
  );
}