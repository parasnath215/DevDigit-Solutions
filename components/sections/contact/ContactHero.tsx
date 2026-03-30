"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { Mail, MessageSquare, Phone, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { Footer } from "../Footer";

const contactMethods = [
  {
    icon: Mail,
    label: "Email Us",
    value: "devdigitsolutions@gmail.com",
    desc: "Typical reply in 2 hours",
    color: "#4f8fff",
    neon: "rgba(79,143,255,0.35)",
  },
  {
    icon: Mail,
    label: "Contact",
    value: "contact@devdigitsolutions.com",
    desc: "Available Mon–Fri, 9am–6pm",
    color: "#00d4ff",
    neon: "rgba(0,212,255,0.35)",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 7007397715",
    desc: "Schedule a discovery call",
    color: "#a855f7",
    neon: "rgba(168,85,247,0.35)",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Lucknow, India",
    desc: "HQ + distributed team",
    color: "#f472b6",
    neon: "rgba(244,114,182,0.35)",
  },
];

export function ContactHero() {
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
    <section ref={sectionRef} className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Parallax BG */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        {/* Neon orbs */}
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(0,212,255,0.14) 0%,transparent 60%)", top: "-200px", right: "-200px" }}
          animate={{ scale: [1, 1.12, 1], x: [0, -30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(168,85,247,0.12) 0%,transparent 60%)", bottom: "5%", left: "-100px" }}
          animate={{ scale: [1, 1.2, 1], y: [0, -25, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
        <motion.div
          className="absolute w-[350px] h-[350px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(244,114,182,0.1) 0%,transparent 60%)", top: "40%", left: "40%" }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="contact-grid" width="70" height="70" patternUnits="userSpaceOnUse">
              <path d="M 70 0 L 0 0 0 70" fill="none" stroke="#6366f1" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contact-grid)" />
        </svg>

        {/* Neon scan line */}
        <motion.div
          className="absolute left-0 w-full h-px pointer-events-none"
          style={{ background: "linear-gradient(90deg,transparent,rgba(0,212,255,0.5),transparent)" }}
          animate={{ top: ["-5%", "105%"] }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
        />

        {/* Floating particles */}
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 5 + 2,
              height: Math.random() * 5 + 2,
              background: ["#4f8fff", "#00d4ff", "#a855f7", "#f472b6"][i % 4],
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
            animate={{ y: [0, -30, 0], x: [0, Math.random() * 20 - 10, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: Math.random() * 5 + 4, repeat: Infinity, ease: "easeInOut", delay: Math.random() * 4 }}
          />
        ))}
      </motion.div>

      {/* Hero content */}
      <motion.div
        className="relative z-10 flex-1 flex flex-col justify-center px-6 lg:px-20 pt-20 pb-10"
        style={{ y: textY, opacity }}
      >
        {/* Badge */}
        {/* <motion.div className="mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase"
            style={{
              background: "rgba(0,212,255,0.1)",
              border: "1px solid rgba(0,212,255,0.35)",
              color: "#00d4ff",
              boxShadow: "0 0 25px rgba(0,212,255,0.2)",
            }}
          >
            <Sparkles size={11} />
            Let's Build Something
          </span>
        </motion.div> */}

        {/* Title */}
        <h1
          ref={titleRef}
          className="font-display font-black leading-[0.95] mb-6 overflow-hidden"
          style={{ fontSize: "clamp(2.8rem,8vw,6.5rem)" }}
        >
          {["Got a", "project", "in mind?"].map((word, wi) => (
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
                        filter: "drop-shadow(0 0 25px rgba(0,212,255,0.5))",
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
          We'd love to hear about your vision. Drop us a message and we'll respond within{" "}
          <span className="font-semibold text-gray-700">2 business hours</span>.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="flex flex-wrap gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
        >
          <motion.button
            className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold text-white"
            style={{ background: "linear-gradient(135deg,#00d4ff,#4f8fff)", boxShadow: "0 8px 30px rgba(0,212,255,0.35)" }}
            whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(0,212,255,0.5)" }}
            whileTap={{ scale: 0.97 }}
          >
            Send a Message
            <motion.div whileHover={{ x: 3 }}><ArrowRight size={14} /></motion.div>
          </motion.button>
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

        {/* Contact method cards - Editorial Refined */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl">
  {contactMethods.map((method, i) => (
    <motion.div
      key={method.label}
      className="group relative"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 + i * 0.1, duration: 0.5 }}
      whileHover={{ y: -6 }}
    >
      <div className="relative p-5 rounded-2xl bg-white/30 backdrop-blur-[2px] transition-all duration-300">
        {/* Dual gradient borders - outer subtle, inner animated */}
        <div 
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `linear-gradient(145deg, ${method.color}60, ${method.color === "#3b82f6" ? "#a855f760" : "#00d4ff60"}, transparent 80%)`,
            padding: "1.5px",
            borderRadius: "1rem",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${method.color}80, ${method.color === "#3b82f6" ? "#a855f780" : "#00d4ff80"})`,
            padding: "1.5px",
            borderRadius: "1rem",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
          animate={{
            background: [
              `linear-gradient(135deg, ${method.color}80, ${method.color === "#3b82f6" ? "#a855f780" : "#00d4ff80"})`,
              `linear-gradient(45deg, ${method.color}80, ${method.color === "#3b82f6" ? "#a855f780" : "#00d4ff80"})`,
              `linear-gradient(135deg, ${method.color}80, ${method.color === "#3b82f6" ? "#a855f780" : "#00d4ff80"})`,
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Editorial icon treatment */}
        <div className="relative mb-4">
          <motion.div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ background: `${method.color}15` }}
            whileHover={{ scale: 1.08 }}
          >
            <method.icon size={18} style={{ color: method.color }} />
          </motion.div>
          
          {/* Editorial rule */}
          <div className="absolute -bottom-3 left-0 w-6 h-px" style={{ background: method.color }} />
        </div>

        {/* Editorial content */}
        <div className="space-y-2">
          <p className="text-[10px] font-mono font-semibold tracking-[0.2em]" style={{ color: method.color }}>
            {method.label.toUpperCase()}
          </p>
          <p className="font-serif font-medium text-gray-800 text-base leading-tight">
            {method.value}
          </p>
          <p className="text-[11px] text-gray-400 font-light italic">
            {method.desc}
          </p>
        </div>
      </div>
    </motion.div>
  ))}
</div>
</motion.div>
    <Footer/>
    </section>
    
  );
}
