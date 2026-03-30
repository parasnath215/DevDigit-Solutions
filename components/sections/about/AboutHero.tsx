"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const teamMembers = [
  { initials: "AK", name: "Alex Kim", role: "Founder & Design", color: "#4f8fff", bio: "15+ years shaping digital experiences for Fortune 500 companies." },
  { initials: "SR", name: "Sara Reyes", role: "Lead Engineer", color: "#00d4ff", bio: "Ex-Google engineer passionate about scalable architecture." },
  { initials: "JM", name: "Jay Mehta", role: "Brand Strategist", color: "#a855f7", bio: "Award-winning strategist behind 12 unicorn brand identities." },
  { initials: "LP", name: "Luna Park", role: "Motion Designer", color: "#f472b6", bio: "Pushing boundaries of interactive storytelling since 2012." },
];

const milestones = [
  { year: "2020", title: "The Beginning", description: "Founded in a small studio with a big vision to redefine digital craftsmanship." },
  { year: "2021", title: "First Major Client", description: "Partnered with global fintech leader to rebuild their entire digital ecosystem." },
  { year: "2022", title: "Global Expansion", description: "Opened offices across three continents and grew the team to 24 specialists." },
  { year: "2023", title: "Industry Recognition", description: "Received 12 international awards for innovation and design excellence." },
  { year: "2024", title: "The Future", description: "Launched AI-powered design tools and continue pushing creative boundaries." },
];

const values = [
  {
    title: "Craft Over Hype",
    description: "We believe in substance over spectacle. Every pixel, every line of code is meticulously considered and purposefully crafted.",
  },
  {
    title: "Radical Collaboration",
    description: "The best ideas emerge when diverse minds converge. We foster an environment where designers, engineers, and strategists work as one.",
  },
  {
    title: "Future-First Thinking",
    description: "We don't just solve today's problems—we anticipate tomorrow's opportunities and build solutions that stand the test of time.",
  },
  {
    title: "Uncompromising Excellence",
    description: "Good enough is never enough. We hold ourselves to the highest standards because our clients deserve nothing less.",
  },
];

const testimonials = [
  {
    quote: "DevDigit didn't just build our product—they elevated our entire vision. Their attention to detail and strategic insight transformed how we think about digital experiences.",
    author: "Michael Chen",
    role: "CTO, Lumina Health",
  },
  {
    quote: "Working with this team feels like having an in-house creative powerhouse. They're not vendors—they're true partners who genuinely care about our success.",
    author: "Sarah Williams",
    role: "Head of Product, Stellar Finance",
  },
  {
    quote: "The level of craftsmanship is extraordinary. Every interaction feels intentional, every animation serves a purpose. This is what happens when art meets engineering.",
    author: "David Rodriguez",
    role: "Creative Director, Nova Studios",
  },
];

const stats = [
  { value: "24", label: "Team Members", description: "All senior-level specialists" },
  { value: "18", label: "Countries", description: "Clients across the globe" },
  { value: "42+", label: "Awards Won", description: "Industry recognition for excellence" },
  { value: "120+", label: "Projects Live", description: "And counting" },
];

export function AboutHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const isMissionInView = useInView(missionRef, { once: true, amount: 0.2 });
  const isValuesInView = useInView(valuesRef, { once: true, amount: 0.2 });
  const isTimelineInView = useInView(timelineRef, { once: true, amount: 0.2 });
  const isTeamInView = useInView(teamRef, { once: true, amount: 0.2 });
  const isTestimonialsInView = useInView(testimonialsRef, { once: true, amount: 0.2 });
  const isCtaInView = useInView(ctaRef, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const titleWords = ["We build", "digital", "futures."];

  // Split text into characters for animation
  const splitText = (text: string) => {
    return text.split("").map((char, i) => (
      <motion.span
        key={i}
        className="inline-block"
        initial={{ y: 80, opacity: 0, rotateX: -60 }}
        animate={{ y: 0, opacity: 1, rotateX: 0 }}
        transition={{ delay: 0.3 + i * 0.03, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "top center" }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ));
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section ref={sectionRef} className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Parallax background layer */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ y: bgY }}
        >
          {/* Large neon orbs */}
          <motion.div
            className="absolute w-[700px] h-[700px] rounded-full"
            style={{
              background: "radial-gradient(circle,rgba(79,143,255,0.18) 0%,transparent 65%)",
              top: "-150px", left: "-100px",
            }}
            animate={{ scale: [1, 1.15, 1], x: [0, 40, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full"
            style={{
              background: "radial-gradient(circle,rgba(168,85,247,0.15) 0%,transparent 65%)",
              top: "30%", right: "-80px",
            }}
            animate={{ scale: [1, 1.2, 1], y: [0, -30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
          <motion.div
            className="absolute w-[400px] h-[400px] rounded-full"
            style={{
              background: "radial-gradient(circle,rgba(0,212,255,0.12) 0%,transparent 65%)",
              bottom: "10%", left: "30%",
            }}
            animate={{ scale: [1, 1.25, 1], x: [0, -20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          />

          {/* Grid mesh */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="about-grid" width="70" height="70" patternUnits="userSpaceOnUse">
                <path d="M 70 0 L 0 0 0 70" fill="none" stroke="#6366f1" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#about-grid)" />
          </svg>

          {/* Diagonal neon scan line */}
          <motion.div
            className="absolute left-0 w-full h-px pointer-events-none"
            style={{ background: "linear-gradient(90deg,transparent,rgba(79,143,255,0.4),transparent)" }}
            animate={{ top: ["-5%", "105%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
          />
        </motion.div>

        {/* Hero content */}
        <motion.div
          className="relative z-10 flex-1 flex flex-col justify-center px-6 lg:px-20 pt-20 pb-16"
          style={{ y: textY, opacity }}
        >
        
          {/* Main title — split character animation */}
          <h1
            className="font-display font-black leading-none mb-6 overflow-hidden"
            style={{ fontSize: "clamp(2.8rem,7vw,6rem)", perspective: "800px" }}
          >
            {titleWords.map((word, wi) => (
              <div key={wi} className="block overflow-hidden">
                <div className="block">
                  {word.split("").map((char, ci) => {
                    const isSpecial = wi === 1 || wi === 2;
                    return (
                      <motion.span
                        key={ci}
                        className="inline-block"
                        initial={{ y: 80, opacity: 0, rotateX: -60 }}
                        animate={{ y: 0, opacity: 1, rotateX: 0 }}
                        transition={{ delay: 0.3 + (wi * word.length + ci) * 0.02, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          transformOrigin: "top center",
                          ...(wi === 1 ? {
                            background: "linear-gradient(135deg,#4f8fff,#00d4ff)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          } : wi === 2 ? {
                            background: "linear-gradient(135deg,#a855f7,#4f8fff)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          } : {
                            color: "#0f1623",
                          }),
                        }}
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            ))}
          </h1>

          {/* Sub headline */}
          <motion.p
            className="text-lg lg:text-xl text-gray-500 max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
          >
            DevDigit was founded on one belief: the best digital products are born at the intersection of{" "}
            <span className="text-gray-700 font-medium">obsessive craft</span> and{" "}
            <span className="text-gray-700 font-medium">rigorous engineering</span>.
          </motion.p>

          {/* CTA row */}
          <motion.div
            className="flex flex-wrap items-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
          >
            <motion.button
              className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold text-white"
              style={{
                background: "linear-gradient(135deg,#3b82f6,#6366f1)",
                boxShadow: "0 8px 30px rgba(99,102,241,0.4)",
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(99,102,241,0.55)" }}
              whileTap={{ scale: 0.97 }}
            >
              Start a Project
              <motion.div whileHover={{ x: 3 }}><ArrowRight size={15} /></motion.div>
            </motion.button>
            <motion.button
              className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold"
              style={{
                background: "rgba(255,255,255,0.55)",
                backdropFilter: "blur(14px)",
                border: "1px solid rgba(255,255,255,0.8)",
                color: "#374151",
                boxShadow: "0 4px 20px rgba(100,120,180,0.12)",
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Meet the Team
            </motion.button>
          </motion.div>

          {/* Floating stat cards */}
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.7 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.5)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: `1px solid rgba(79,143,255,0.2)`,
                  boxShadow: `0 4px 20px rgba(79,143,255,0.12)`,
                }}
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1.6 + i * 0.08, type: "spring", stiffness: 280 }}
                whileHover={{ y: -4, boxShadow: `0 12px 30px rgba(79,143,255,0.25)`, scale: 1.03 }}
              >
                <div>
                  <p className="font-display font-bold text-lg leading-none" style={{ color: "#4f8fff", textShadow: `0 0 15px rgba(79,143,255,0.55)` }}>
                    {stat.value}
                  </p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Team avatars row */}
        <motion.div
          className="relative z-10 px-6 lg:px-20 pb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.7 }}
        >
          <div
            className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.55)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.8)",
              boxShadow: "0 8px 30px rgba(100,120,180,0.12)",
            }}
          >
            <div className="flex -space-x-3">
              {teamMembers.map((m, i) => (
                <motion.div
                  key={m.initials}
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-xs border-2 border-white cursor-pointer"
                  style={{ background: `linear-gradient(135deg,${m.color},${m.color}aa)`, boxShadow: `0 0 12px ${m.color}44`, zIndex: teamMembers.length - i }}
                  initial={{ scale: 0, x: -20 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ delay: 1.9 + i * 0.07, type: "spring", stiffness: 300 }}
                  whileHover={{ scale: 1.2, zIndex: 10, y: -4 }}
                  title={`${m.name} — ${m.role}`}
                >
                  {m.initials}
                </motion.div>
              ))}
            </div>
            <div className="h-6 w-px bg-gray-200" />
            <div>
              <p className="text-sm font-semibold text-gray-700">Senior team, zero juniors</p>
              <p className="text-xs text-gray-400">Every project. Every time.</p>
            </div>
          </div>
        </motion.div>

        
      </section>

      {/* Mission Section */}
        <motion.section
          ref={missionRef}
          className="py-32 px-6 lg:px-20 relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={isMissionInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Background texture */}
          <div className="absolute inset-0 bg-[#faf9f8]">
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] opacity-30" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
              
              {/* Left Column - Mission Content */}
              <motion.div 
                className="lg:col-span-7 space-y-8"
                initial={{ opacity: 0, y: 20 }}
                animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.7 }}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-gray-400" />
                    <span className="text-xs font-mono tracking-wider text-blue-500 uppercase">Manifesto</span>
                  </div>
                  <h2 className="text-5xl lg:text-6xl font-light tracking-tight text-blue-400 leading-[1.1]">
                    We build things
                    <br />
                    that <span className="font-semibold border-b-2 border-gray-900">actually work</span>.
                  </h2>
                </div>
                
                <p className="text-gray-500 text-base leading-relaxed max-w-xl">
                  No jargon. No overpromising. Just honest, thoughtful work that solves real problems. 
                  We've been in this long enough to know what matters: clarity, craft, and follow-through.
                </p>
                
                <div className="space-y-6 pt-4">
                  <div className="flex gap-5 group cursor-pointer">
                    <div className="text-2xl font-mono font-light text-gray-300 group-hover:text-gray-400 transition-colors">01</div>
                    <div>
                      <h3 className="font-medium text-gray-800 mb-1">Design-led, engineering-driven</h3>
                      <p className="text-gray-400 text-sm">Beauty that works. Performance that feels good.</p>
                    </div>
                  </div>
                  <div className="flex gap-5 group cursor-pointer">
                    <div className="text-2xl font-mono font-light text-gray-300 group-hover:text-gray-400 transition-colors">02</div>
                    <div>
                      <h3 className="font-medium text-gray-800 mb-1">Partners, not vendors</h3>
                      <p className="text-gray-400 text-sm">We're in this together. Your wins are our wins.</p>
                    </div>
                  </div>
                  <div className="flex gap-5 group cursor-pointer">
                    <div className="text-2xl font-mono font-light text-gray-300 group-hover:text-gray-400 transition-colors">03</div>
                    <div>
                      <h3 className="font-medium text-gray-800 mb-1">No ego, just execution</h3>
                      <p className="text-gray-400 text-sm">Leave the attitude. Bring the solutions.</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Column - Quote / Credibility */}
              <motion.div 
                className="lg:col-span-5"
                initial={{ opacity: 0, y: 20 }}
                animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.7 }}
              >
                <div className="bg-white border border-gray-100 p-8 rounded-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                  <svg className="w-8 h-8 text-gray-200 mb-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-gray-500 text-base leading-relaxed mb-6">
                    "The difference between good and great isn't just technical skill — it's 
                    understanding what someone actually needs versus what they're asking for."
                  </p>
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                    <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm font-medium">
                      MK
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 text-sm">Maya Krishnamurthy</p>
                      <p className="text-xs text-gray-400">Partner, Product Strategy</p>
                    </div>
                  </div>
                </div>

                {/* Simple stat */}
                <div className="mt-8 flex items-center justify-between px-2">
                  <div>
                    <p className="text-3xl font-light tracking-tight text-gray-900">120+</p>
                    <p className="text-xs text-gray-400 mt-1">projects shipped</p>
                  </div>
                  <div className="w-px h-8 bg-gray-200" />
                  <div>
                    <p className="text-3xl font-light tracking-tight text-gray-900">98%</p>
                    <p className="text-xs text-gray-400 mt-1">client retention</p>
                  </div>
                  <div className="w-px h-8 bg-gray-200" />
                  <div>
                    <p className="text-3xl font-light tracking-tight text-gray-900">6yr</p>
                    <p className="text-xs text-gray-400 mt-1">average partnership</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>
      
      
      {/* Values Section */}
<motion.section
  ref={valuesRef}
  className="py-32 px-6 lg:px-20 relative overflow-hidden bg-white"
  initial={{ opacity: 0 }}
  animate={isValuesInView ? { opacity: 1 } : { opacity: 0 }}
  transition={{ duration: 0.6 }}
>
  {/* Subtle background texture */}
  <div className="absolute inset-0 bg-[radial-gradient(#f0f0f0_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />
  
  <div className="relative z-10 max-w-7xl mx-auto">
    <div className="max-w-2xl mx-auto text-center mb-20">
      <motion.div
        className="flex items-center justify-center gap-3 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div className="w-8 h-px bg-gray-300" />
        <span className="text-xs font-mono tracking-wider text-blue-600 uppercase">Principles</span>
        <div className="w-8 h-px bg-gray-300" />
      </motion.div>
      
      <motion.h2
        className="text-4xl lg:text-5xl font-light tracking-tight text-blue-400"
        initial={{ opacity: 0, y: 20 }}
        animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        How we work.
      </motion.h2>
      
      <motion.p
        className="text-grey-400 text-sm mt-4 max-w-md mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        No manifesto BS. Just the things we actually live by.
      </motion.p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-100 border border-gray-100">
      {values.map((value, index) => (
        <motion.div
          key={value.title}
          className="bg-white p-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 + index * 0.08, duration: 0.5 }}
          whileHover={{ backgroundColor: "#fafafa" }}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-blue-500">{(index + 1).toString().padStart(2, '0')}</span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>
            <h3 className="text-lg font-medium text-black tracking-tight">
              {value.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {value.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</motion.section>
      
      {/* Team Section */}
<motion.section
  ref={teamRef}
  className="py-32 px-6 lg:px-20 relative overflow-hidden bg-white"
  initial={{ opacity: 0 }}
  animate={isTeamInView ? { opacity: 1 } : { opacity: 0 }}
  transition={{ duration: 0.6 }}
>
  {/* Subtle background texture */}
  <div className="absolute inset-0 bg-[radial-gradient(#f0f0f0_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />
  
  <div className="relative z-10 max-w-7xl mx-auto">
    <div className="max-w-2xl mx-auto text-center mb-20">
      <motion.div
        className="flex items-center justify-center gap-3 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div className="w-8 h-px bg-gray-300" />
        <span className="text-xs font-mono tracking-wider text-blue-600 uppercase">People</span>
        <div className="w-8 h-px bg-gray-300" />
      </motion.div>
      
      <motion.h2
        className="text-4xl lg:text-5xl font-light tracking-tight text-blue-400"
        initial={{ opacity: 0, y: 20 }}
        animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        The team.
      </motion.h2>
      
      <motion.p
        className="text-gray-400 text-sm mt-4 max-w-md mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        Real people doing real work. No stock photos, no inflated titles.
      </motion.p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-100 border border-gray-100">
      {teamMembers.map((member, index) => (
        <motion.div
          key={member.name}
          className="bg-white p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 + index * 0.08, duration: 0.5 }}
          whileHover={{ backgroundColor: "#fafafa" }}
        >
          {/* Avatar */}
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-gray-900 flex items-center justify-center text-white text-xl font-medium tracking-tight">
              {member.initials}
            </div>
          </div>
          
          {/* Info */}
          <div className="space-y-2">
            <h3 className="text-base font-medium text-gray-800">
              {member.name}
            </h3>
            <p className="text-xs text-gray-400 font-mono tracking-wide">
              {member.role}
            </p>
            <p className="text-xs text-gray-400 leading-relaxed pt-3">
              {member.bio}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</motion.section>
      
      {/* CTA Section */}
      <motion.section
        ref={ctaRef}
        className="py-24 px-6 lg:px-20 bg-gradient-to-br from-gray-900 to-gray-800"
        initial={{ opacity: 0 }}
        animate={isCtaInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Ready to build something extraordinary?
          </motion.h2>
          <motion.p
            className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Let's collaborate and create digital experiences that inspire, engage, and deliver results.
          </motion.p>
          <motion.button
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-white"
            style={{
              background: "linear-gradient(135deg,#3b82f6,#6366f1)",
              boxShadow: "0 8px 30px rgba(99,102,241,0.4)",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isCtaInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.4, type: "spring" }}
            whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(99,102,241,0.55)" }}
            whileTap={{ scale: 0.97 }}
          >
            Start a Conversation
            <motion.div whileHover={{ x: 3 }}><ArrowRight size={18} /></motion.div>
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
}