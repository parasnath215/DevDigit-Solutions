"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";


export function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;
    const words = titleRef.current.querySelectorAll(".word");
    gsap.fromTo(
      words,
      { y: 60, opacity: 0, rotateX: -40 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "power4.out",
        delay: 0.3,
      }
    );
  }, []);

  const words = "We design, build, and optimize digital products.".split(" ");

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      
{/* Background Image with Overlay */}

{/* Light Overlay */}
      {/* Content Card */}
      <div className="glass-card p-8 relative z-10">
        
        {/* Decorative gradient blob */}
        <div
          className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
            transform: "translate(30%, -30%)",
          }}
        />

        {/* Light Waves */}
        <div className="absolute bottom-0 right-0 w-full h-full pointer-events-none">
          <svg
            className="absolute bottom-0 right-0 w-[150%] h-auto opacity-10"
            viewBox="0 0 1440 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#fff"
              fillOpacity="1"
              d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
           <svg
            className="absolute -bottom-10 right-0 w-[150%] h-auto opacity-5"
            viewBox="0 0 1440 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#fff"
              fillOpacity="1"
              d="M0,192L48,197.3C96,203,192,213,288,202.7C384,192,480,160,576,149.3C672,139,768,149,864,176C960,203,1056,245,1152,240C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>

        <div className="relative z-10">
          {/* Main headline */}
          <h1
            ref={titleRef}
            className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl text-gray-900 leading-tight mb-3"
            style={{ perspective: "1000px" }}
          >
            {words.map((word, i) => (
              <span
                key={i}
                className="word inline-block mr-[0.25em] opacity-0"
              >
                {word === "optimize" ? (
                  <span className="text-gradient">{word}</span>
                ) : (
                  word
                )}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <motion.p
            className="text-gray-600 text-base mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            High-performance websites that engage and convert.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
          >
            <motion.button
              className="btn-secondary px-6 py-3 rounded-xl text-sm font-semibold border border-gray-300/80 bg-white/50 backdrop-blur-sm"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              View Work
            </motion.button>
            <motion.button
              className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold"
              whileHover={{
                scale: 1.05,
                y: -2,
                boxShadow: "0 12px 30px rgba(99,102,241,0.4)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              <a href="/contact"
              >Hire Us</a>
            </motion.button>
          </motion.div>
        </div>

        {/* Floating accent elements */}
        <motion.div
          className="absolute top-6 right-20 w-2 h-2 rounded-full bg-blue-400 opacity-60"
          animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-12 right-28 w-1.5 h-1.5 rounded-full bg-indigo-400 opacity-50"
          animate={{ y: [0, -6, 0], opacity: [0.5, 0.9, 0.5] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
        <motion.div
          className="absolute top-4 right-10 w-1 h-1 rounded-full bg-cyan-400 opacity-70"
          animate={{ y: [0, -10, 0], opacity: [0.7, 1, 0.7] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>
    </motion.div>
  );
}