"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CTO at NVIDIA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    content: "The team delivered an extraordinary platform that handles millions of requests daily. Their attention to performance is unmatched.",
    rating: 5,
    color: "#76B900",
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "Head of Design at Spotify",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    content: "Working with this team feels like having an in-house design agency that actually understands code. The micro-interactions are sublime.",
    rating: 5,
    color: "#1DB954",
  },
  {
    id: 3,
    name: "Emily Watson",
    role: "VP of Product at Airbnb",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    content: "They didn't just build a product; they crafted an experience. Our conversion rates doubled within months of launch.",
    rating: 5,
    color: "#FF5A5F",
  },
  {
    id: 4,
    name: "David Kim",
    role: "Engineering Lead at Stripe",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    content: "The security-first approach and clean code architecture made our PCI compliance seamless. Absolute professionals.",
    rating: 5,
    color: "#635BFF",
  },
  {
    id: 5,
    name: "Jessica Miller",
    role: "Creative Director at Figma",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop",
    content: "Their design system implementation was flawless. They truly understand the balance between aesthetics and functionality.",
    rating: 5,
    color: "#F24E1E",
  },
  {
    id: 6,
    name: "Alex Thompson",
    role: "Product Manager at Notion",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
    content: "The collaboration was seamless, and the final product exceeded our expectations. They're now our go-to partner.",
    rating: 5,
    color: "#000000",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-advance testimonials every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const testimonial = testimonials[currentIndex];

  // Split name into words for 3D animation
  const splitIntoWords = (text: string) => {
    return text.split(' ').map((word, i) => ({
      word: word + ' ',
      key: i
    }));
  };

  const nameWords = splitIntoWords(testimonial.name);
  const roleWords = splitIntoWords(testimonial.role);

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

  // Card animation variants - fade with scale and blur
  const cardVariants = {
    enter: (direction: number) => ({
      opacity: 0,
      scale: 0.8,
      filter: "blur(20px)",
    }),
    center: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
    exit: (direction: number) => ({
      opacity: 0,
      scale: 0.8,
      filter: "blur(20px)",
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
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
          Client Stories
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
          What our clients{" "}
          <span style={{ WebkitTextStroke: "1.5px #7202FC", color: "transparent" }}>
            say
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-400 text-center max-w-2xl mx-auto mt-6 text-lg"
        >
          Don't just take our word for it — hear from the teams we've helped transform
        </motion.p>
      </div>

      {/* Testimonials Carousel */}
      <div className="relative max-w-5xl mx-auto px-4">
        <div className="relative min-h-[500px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative w-full max-w-3xl mx-auto"
            >
              {/* Background Glow Effect - Pulsing */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-3xl"
                  style={{ background: testimonial.color, opacity: 0.15 }}
                />
              </motion.div>

              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl p-8 md:p-12">
                {/* Quote Icon */}
                <motion.div
                  className="absolute top-6 right-6 text-7xl font-serif opacity-10"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  style={{ color: testimonial.color }}
                >
                  "
                </motion.div>

                {/* Rating Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.svg
                      key={i}
                      className="w-5 h-5"
                      fill={testimonial.color}
                      viewBox="0 0 20 20"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </motion.svg>
                  ))}
                </div>

                {/* Content with staggered word reveal */}
                <motion.p
                  className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {testimonial.content.split(' ').map((word, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + idx * 0.02 }}
                      style={{ display: "inline-block", marginRight: "4px" }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.p>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <motion.img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2"
                    style={{ borderColor: testimonial.color }}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 200 }}
                  />
                  <div>
                    <h4 className="font-display font-bold text-gray-900 text-lg">
                      {nameWords.map((wordObj, idx) => (
                        <motion.span
                          key={wordObj.key}
                          custom={idx}
                          variants={wordVariants}
                          initial="hidden"
                          animate="visible"
                          style={{ display: "inline-block", transformStyle: "preserve-3d" }}
                        >
                          {wordObj.word}
                        </motion.span>
                      ))}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {roleWords.map((wordObj, idx) => (
                        <motion.span
                          key={wordObj.key}
                          custom={idx}
                          variants={wordVariants}
                          initial="hidden"
                          animate="visible"
                          style={{ display: "inline-block", transformStyle: "preserve-3d" }}
                        >
                          {wordObj.word}
                        </motion.span>
                      ))}
                    </p>
                  </div>
                </div>

                {/* Animated Border - Sliding from left */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: testimonial.color }}
                  initial={{ scaleX: 0, transformOrigin: "left" }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-30">
          <motion.button
            onClick={handlePrev}
            className="pointer-events-auto w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.95 }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>
          <motion.button
            onClick={handleNext}
            className="pointer-events-auto w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.95 }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className="group"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                className={`rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-8 h-2"
                    : "w-2 h-2 bg-gray-300 group-hover:bg-gray-400"
                }`}
                style={{
                  background: idx === currentIndex ? testimonials[currentIndex].color : undefined,
                }}
                animate={idx === currentIndex ? { scaleX: [1, 1.2, 1] } : {}}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.button>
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
            { num: 98, label: "Client Satisfaction", suffix: "%" },
            { num: 4.9, label: "Average Rating", suffix: "★" },
            { num: 500, label: "Happy Clients", suffix: "+" },
            { num: 12, label: "Years Experience", suffix: "" },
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