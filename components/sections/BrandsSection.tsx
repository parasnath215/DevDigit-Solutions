"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const brands = [
  {
    name: "NVIDIA",
    logo: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=200&h=200&fit=crop",
    industry: "AI & Computing",
    color: "#76B900",
  },
  {
    name: "Spotify",
    logo: "https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?w=200&h=200&fit=crop",
    industry: "Music Tech",
    color: "#1DB954",
  },
  {
    name: "Airbnb",
    logo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=200&h=200&fit=crop",
    industry: "Hospitality",
    color: "#FF5A5F",
  },
  {
    name: "Stripe",
    logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop",
    industry: "Fintech",
    color: "#635BFF",
  },
  {
    name: "Figma",
    logo: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=200&h=200&fit=crop",
    industry: "Design Tools",
    color: "#F24E1E",
  },
  {
    name: "Notion",
    logo: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=200&h=200&fit=crop",
    industry: "Productivity",
    color: "#000000",
  },
];

function BrandCard({ brand, index }: { brand: typeof brands[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);

  // Split brand name into words for animation
  const splitIntoWords = (text: string) => {
    return text.split(' ').map((word, i) => ({
      word: word + ' ',
      key: i
    }));
  };

  const words = splitIntoWords(brand.name);

  // Word animation variants - 3D flip like Services section
  const wordVariants = {
    hidden: { scale: 0, opacity: 0, rotateX: -90 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      rotateX: 0,
      transition: {
        delay: i * 0.06,
        duration: 0.5,
        ease: [0.68, -0.55, 0.265, 1.55],
      },
    }),
  };

  return (
    <motion.div
      ref={ref}
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
        animate={{
          y: isHovered ? -8 : 0,
          boxShadow: isHovered ? `0 20px 40px -12px ${brand.color}40` : "0 10px 30px -15px rgba(0,0,0,0.1)",
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${brand.color}20, transparent 70%)`,
          }}
        />

        {/* Image Container */}
        <div className="relative p-8 flex items-center justify-center h-32">
          <motion.img
            src={brand.logo}
            alt={brand.name}
            className="w-16 h-16 object-contain rounded-full"
            animate={{
              scale: isHovered ? 1.15 : 1,
              rotate: isHovered ? 360 : 0,
            }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          />
        </div>

        {/* Content */}
        <div className="p-6 pt-0 text-center">
          <h3 className="font-display font-bold text-lg text-gray-900 mb-1">
            {words.map((wordObj, idx) => (
              <motion.span
                key={wordObj.key}
                custom={idx}
                variants={wordVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                style={{ display: "inline-block", transformStyle: "preserve-3d" }}
              >
                {wordObj.word}
              </motion.span>
            ))}
          </h3>
          <motion.p
            className="text-xs text-gray-400"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            {brand.industry}
          </motion.p>
        </div>

        {/* Animated Border - Sliding from left */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px]"
          style={{ background: brand.color }}
          initial={{ scaleX: 0, transformOrigin: "left" }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
}

export function BrandsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Auto-rotate marquee
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % brands.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Marquee animation variants
  const marqueeVariants = {
    animate: {
      x: ["0%", "-100%"],
      transition: {
        duration: 25,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      {/* Section Header */}
      <div className="relative z-10 px-10 lg:px-20 mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[11px] tracking-[0.3em] uppercase font-semibold mb-5 text-center"
          style={{ color: "#b0b8c8" }}
        >
          Trusted By Industry Leaders
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display font-black leading-none text-center"
          style={{
            fontSize: "clamp(3rem,7vw,5.5rem)",
            color: "#0f1623",
            letterSpacing: "-0.03em",
          }}
        >
          Brands that{" "}
          <span style={{ WebkitTextStroke: "1.5px #7202FC", color: "transparent" }}>
            trust us
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-400 text-center max-w-2xl mx-auto mt-6 text-lg"
        >
          Powering digital experiences for the world's most innovative companies
        </motion.p>
      </div>

      {/* Marquee Animation Row - Apple-style infinite scroll */}
      <div className="relative overflow-hidden py-8 mb-16">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          variants={marqueeVariants}
          animate="animate"
        >
          {[...brands, ...brands].map((brand, i) => (
            <motion.div
              key={`${brand.name}-${i}`}
              className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white shadow-md border border-gray-100"
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <img src={brand.logo} alt={brand.name} className="w-6 h-6 rounded-full object-cover" />
              <span className="text-gray-700 font-semibold text-sm">{brand.name}</span>
              <span className="text-gray-400 text-xs">{brand.industry}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Grid Layout */}
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {brands.map((brand, i) => (
            <BrandCard key={brand.name} brand={brand} index={i} />
          ))}
        </div>
      </div>

      {/* Stats Counter */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto mt-20 px-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: 150, label: "Projects Delivered", suffix: "+" },
            { num: 98, label: "Client Satisfaction", suffix: "%" },
            { num: 24, label: "Industry Awards", suffix: "" },
            { num: 50, label: "Team Members", suffix: "+" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="font-display font-bold text-3xl text-gray-900">
                {stat.num}{stat.suffix}
              </div>
              <div className="text-xs text-gray-400 mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}