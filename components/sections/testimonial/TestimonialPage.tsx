"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import TestimonialCarousel from "./Testimonial";
import { Footer } from "../Footer";

const stats = [
  { value: "98%", label: "Client Satisfaction", description: "Based on 150+ reviews" },
  { value: "4.9/5", label: "Average Rating", description: "Across all platforms" },
  { value: "500+", label: "Projects Delivered", description: "And counting" },
  { value: "24/7", label: "Support", description: "Dedicated team" },
];

export default function TestimonialPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const isStatsInView = useInView(statsRef, { once: true, amount: 0.2 });
  const isCtaInView = useInView(ctaRef, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const titleWords = ["What our", "clients", "say."];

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
              <pattern id="testimonial-grid" width="70" height="70" patternUnits="userSpaceOnUse">
                <path d="M 70 0 L 0 0 0 70" fill="none" stroke="#6366f1" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#testimonial-grid)" />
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
            Don't just take our word for it. Here's what our clients say about working with us and the digital experiences we've created together.
          </motion.p>

          {/* CTA row */}
          <motion.div
            className="flex flex-wrap items-center gap-4"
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
              Share Your Story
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
              View Case Studies
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Testimonial Carousel Section */}
      <section className="relative bg-[#f2f1ef] overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <svg className="absolute top-0 left-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="testimonial-dots" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1.5" fill="#000" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#testimonial-dots)" />
          </svg>
        </div>
        
        <TestimonialCarousel />
      </section>

      {/* Stats Section */}
<section ref={statsRef} className="relative py-32 px-6 lg:px-20 bg-[#f8f7f4] overflow-hidden">
  <div className="absolute inset-0 bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:32px_32px] opacity-30" />
  
  <div className="relative z-10 max-w-7xl mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center mb-20"
    >
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="w-12 h-px bg-blue-300" />
        <span className="text-xs font-mono tracking-[0.2em] uppercase text-blue-900/60">
          Evidence
        </span>
        <div className="w-12 h-px bg-blue-300" />
      </div>
      
      <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-blue-400 mb-4">
        Numbers, not noise.
      </h2>
      
      <p className="text-blue-900/50 text-sm max-w-md mx-auto">
        Real results from real partnerships.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-blue-100 border border-blue-100">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: index * 0.08, duration: 0.5 }}
          className="bg-white p-10 text-center"
        >
          <motion.div
            className="text-4xl md:text-5xl font-light tracking-tight mb-3 text-blue-600"
            initial={{ opacity: 0 }}
            animate={isStatsInView ? { opacity: 1 } : {}}
            transition={{ delay: index * 0.08 + 0.2, duration: 0.4 }}
          >
            {stat.value}
          </motion.div>
          <div className="font-medium text-blue-900 text-sm mb-1">{stat.label}</div>
          <div className="text-blue-900/40 text-xs font-mono">{stat.description}</div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

{/* CTA Section */}
<section ref={ctaRef} className="relative  px-6 lg:px-20 bg-[#f8f7f4] overflow-hidden">
  <div className="absolute inset-0 bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:32px_32px] opacity-30" />
  
  <div className="relative z-10 max-w-4xl mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="w-12 h-px bg-blue-300" />
        <span className="text-xs font-mono tracking-[0.2em] uppercase text-blue-900/60">
          Connect
        </span>
        <div className="w-12 h-px bg-blue-300" />
      </div>
      
      <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-blue-400 mb-4">
        Let's work together.
      </h2>
      
      <p className="text-blue-900/50 text-sm max-w-md mx-auto mb-10">
        No pressure. Just a conversation about what you need.
      </p>
      
      <motion.button
        className="inline-flex items-center gap-2 px-8 py-4 bg-blue-900 text-white text-sm font-medium tracking-wide"
        style={{
          borderRadius: "2px",
          letterSpacing: "0.05em",
        }}
        whileHover={{ backgroundColor: "#1e3a8a" }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 20 }}
        animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Start a conversation
        <ArrowRight size={16} strokeWidth={1.5} />
      </motion.button>
      
      {/* Decorative line */}
      <motion.div 
        className="mt-16 flex justify-center"
        initial={{ opacity: 0, width: 0 }}
        animate={isCtaInView ? { opacity: 1, width: "auto" } : {}}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <div className="w-16 h-px bg-blue-200" />
      </motion.div>
    </motion.div>
  </div>
  
</section>
<Footer/>
    </div>
    
  );
}