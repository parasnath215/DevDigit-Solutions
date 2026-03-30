"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

// Shared CircularGauge component
function CircularGauge({
  value,
  size = 80,
  strokeWidth = 8,
  color = "#3b82f6",
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const [animatedValue, setAnimatedValue] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = { val: 0 };
    gsap.to(controls, {
      val: value,
      duration: 1.8,
      ease: "power3.out",
      delay: 0.5,
      onUpdate() {
        setAnimatedValue(Math.round(controls.val));
      },
    });
  }, [inView, value]);

  const offset = circumference - (animatedValue / 100) * circumference;

  return (
    <div ref={ref} className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.8, delay: 0.5, ease: "easeOut" }}
          style={{
            filter: `drop-shadow(0 0 6px ${color}88)`,
          }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-display font-bold text-xl leading-none"
          style={{ color }}
        >
          {animatedValue}
        </span>
      </div>
    </div>
  );
}

// Shared AnimatedCounter component
function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = { val: 0 };
    gsap.to(controls, {
      val: value,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.3,
      onUpdate() {
        setCount(Math.round(controls.val));
      },
    });
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// Card 1: Performance Score Card - Focus on main score and circular gauge
export function PerformanceScoreCard() {
  return (
    <div className="glass-card p-5 h-full flex flex-col gap-4 relative overflow-hidden">
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          boxShadow: [
            "inset 0 0 30px rgba(59,130,246,0.05)",
            "inset 0 0 60px rgba(59,130,246,0.1)",
            "inset 0 0 30px rgba(59,130,246,0.05)",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Header */}
      <div>
        <h3 className="font-display font-bold text-gray-800 text-base">
          Performance Score
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">Overall rating</p>
      </div>

      {/* Main score and gauge */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="font-display font-bold text-4xl text-gray-800">
              <AnimatedCounter value={98} />
            </span>
            <span className="text-gray-400 text-sm">/100</span>
          </div>
          <p className="text-xs text-green-600 font-semibold mt-1">
            ↑ Excellent
          </p>
        </div>

        {/* Circular gauge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
        >
          <div className="relative">
            <CircularGauge
              value={99}
              size={90}
              strokeWidth={8}
              color="#3b82f6"
            />
            {/* Inner glow */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{
                boxShadow: [
                  "0 0 15px rgba(59,130,246,0.2)",
                  "0 0 30px rgba(59,130,246,0.4)",
                  "0 0 15px rgba(59,130,246,0.2)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>

      
    </div>
  );
}

// Card 2: Performance Metrics Card - Focus on detailed metrics bars
export function PerformanceMetricsCard() {
  return (
    <div className="glass-card p-5 h-full flex flex-col gap-4 relative overflow-hidden">
      {/* Header */}
      <div>
        <h3 className="font-display font-bold text-gray-800 text-base">
          Core Web Vitals
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">Real user metrics</p>
      </div>

      {/* Mini performance bars */}
      <div className="flex flex-col gap-3 flex-1">
        {[
          { label: "FCP", name: "First Contentful Paint", value: 95, color: "#3b82f6" },
          { label: "LCP", name: "Largest Contentful Paint", value: 88, color: "#6366f1" },
          { label: "CLS", name: "Cumulative Layout Shift", value: 99, color: "#10b981" },
          { label: "TTI", name: "Time to Interactive", value: 92, color: "#f59e0b" },
        ].map((metric, i) => (
          <motion.div
            key={metric.label}
            className="flex flex-col gap-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-700 w-8">
                  {metric.label}
                </span>
                <span className="text-[10px] text-gray-400">{metric.name}</span>
              </div>
              <span
                className="text-xs font-semibold"
                style={{ color: metric.color }}
              >
                <AnimatedCounter value={metric.value} />%
              </span>
            </div>
            <div
              className="w-full h-1.5 rounded-full overflow-hidden"
              style={{ background: "rgba(0,0,0,0.06)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: metric.color }}
                initial={{ width: 0 }}
                animate={{ width: `${metric.value}%` }}
                transition={{
                  duration: 1.2,
                  delay: 0.6 + i * 0.1,
                  ease: "easeOut",
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Grade indicator */}
      <motion.div
        className="flex items-center justify-between mt-2 pt-2 border-t border-white/50"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <span className="text-[10px] text-gray-400">PageSpeed Score</span>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="text-xs font-bold text-green-600">Grade A</span>
        </div>
      </motion.div>
    </div>
  );
}