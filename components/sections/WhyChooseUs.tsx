"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const reasons = [
  {
    title: "Lightning Performance",
    desc: "We engineer sites that score 95+ on Core Web Vitals — speed is never an afterthought.",
    color: "#4f8fff",
    stats: "2.3s avg load time",
  },
  {
    title: "AI-Driven Workflows",
    desc: "Integrating cutting-edge AI tooling into every build phase to ship faster and smarter.",
    color: "#00d4ff",
    stats: "70% faster delivery",
  },
  {
    title: "Enterprise Security",
    desc: "Security-first architecture with automated scanning, WAF rules, and zero-trust design.",
    color: "#a855f7",
    stats: "99.99% uptime",
  },
  {
    title: "Revenue Optimised",
    desc: "Every pixel is tested. Our average client sees +48% conversion lift within 90 days.",
    color: "#00ff87",
    stats: "+48% conversion",
  },
  {
    title: "Dedicated Team",
    desc: "A senior designer and engineer assigned to your project — not passed down a chain.",
    color: "#f59e0b",
    stats: "100% dedicated",
  },
  {
    title: "Award-Winning Work",
    desc: "Awwwards, FWA & CSS Design Awards recognise our obsessive attention to craft.",
    color: "#f472b6",
    stats: "12 industry awards",
  },
];

function ReasonItem({
  reason,
  index,
}: {
  reason: (typeof reasons)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="py-8 border-b border-gray-100 last:border-b-0">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Title Section */}
          <div className="flex-1">
            <motion.div
              className="flex items-center gap-3 mb-2"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 + 0.1 }}
            >
              <motion.div
                className="w-1 h-6 rounded-full"
                style={{ background: reason.color }}
                initial={{ height: 0 }}
                animate={inView ? { height: 24 } : {}}
                transition={{ duration: 0.4, delay: index * 0.08 + 0.2 }}
              />
              <h3 className="font-display font-bold text-2xl text-gray-900">
                {reason.title}
              </h3>
            </motion.div>

            {/* Description with staggered line animation */}
            <motion.p
              className="text-gray-500 leading-relaxed ml-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 + 0.3 }}
            >
              {reason.desc}
            </motion.p>
          </div>

          {/* Stats Badge with flip animation */}
          <motion.div
            className="md:text-right"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: index * 0.08 + 0.4 }}
          >
            <motion.div
              className="inline-block px-4 py-2 rounded-full text-sm font-semibold tracking-wide"
              style={{
                background: `${reason.color}10`,
                color: reason.color,
                border: `1px solid ${reason.color}20`,
              }}
              animate={
                isHovered
                  ? { rotateX: 360, scale: 1.05 }
                  : { rotateX: 0, scale: 1 }
              }
              transition={{ duration: 0.5 }}
            >
              {reason.stats}
            </motion.div>
          </motion.div>
        </div>

        {/* Progress bar that fills on scroll */}
        <motion.div
          className="mt-4 h-[2px] rounded-full overflow-hidden"
          style={{ background: `${reason.color}20` }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: index * 0.08 + 0.5 }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: reason.color }}
            initial={{ width: "0%" }}
            animate={inView ? { width: "100%" } : {}}
            transition={{ duration: 1, delay: index * 0.08 + 0.6, ease: "easeOut" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

// Fixed CountUp component - renders a span instead of div to avoid nesting issues
function CountUp({ target, suffix = "", duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(current);
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {Math.floor(count)}
      {suffix}
    </span>
  );
}

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section ref={sectionRef} id="about" className="relative px-10 lg:px-20 py-20 overflow-hidden">
      {/* Subtle background gradient */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(114,2,252,0.05) 0%, transparent 70%)" }}
      />

      {/* Section heading - Same style as Services section */}
      <div className="relative z-10 mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[11px] tracking-[0.3em] uppercase font-semibold mb-5 text-center"
          style={{ color: "#b0b8c8" }}
        >
          Why Choose Us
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
          Built<br />
          <span style={{ WebkitTextStroke: "1.5px #7202FC", color: "transparent" }}>
            Different.
          </span>
        </motion.h2>
      </div>

      {/* Subtitle with fade and slide */}
      <motion.p
        className="text-center text-gray-400 max-w-xl mx-auto mb-14 text-base"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        We combine senior-level design craft with engineering precision — no juniors, no outsourcing, no shortcuts.
      </motion.p>

      {/* Reasons list with new animation style */}
      <div className="max-w-4xl mx-auto">
        {reasons.map((r, i) => (
          <ReasonItem key={r.title} reason={r} index={i} />
        ))}
      </div>

      {/* Bottom stats bar with count-up animation - fixed nesting issue */}
      <motion.div
        className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 flex flex-wrap items-center justify-around gap-6 border border-gray-100"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        {[
          { num: 120, label: "Projects Launched", suffix: "+", color: "#4f8fff" },
          { num: 98, label: "Client Retention", suffix: "%", color: "#00d4ff" },
          { num: 4.9, label: "Average Rating", suffix: "★", color: "#a855f7" },
          { num: 3.9, label: "Monthly Visits", suffix: "M", color: "#00ff87" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
          >
            <div className="font-display font-bold text-3xl text-gray-900">
              <CountUp target={stat.num} suffix={stat.suffix} />
            </div>
            <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}