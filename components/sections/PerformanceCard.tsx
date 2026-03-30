"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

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

export function PerformanceCard() {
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
          Performance
        </h3>
      </div>

      {/* Speed score row */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="font-display font-bold text-3xl text-gray-800">
              <AnimatedCounter value={98} />
            </span>
            <span className="text-gray-400 text-sm">/100</span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">Speed</p>
        </div>

        {/* Circular gauge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
        >
          <div className="relative">
            <CircularGauge
              value={97}
              size={76}
              strokeWidth={7}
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

      {/* Load time label */}
      <motion.div
        className="flex items-center justify-end -mt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="text-xs text-gray-400">Load Time</span>
      </motion.div>

      {/* Mini performance bars */}
      {[
        { label: "FCP", value: 95, color: "#3b82f6" },
        { label: "LCP", value: 88, color: "#6366f1" },
        { label: "CLS", value: 99, color: "#10b981" },
        { label: "TTI", value: 92, color: "#f59e0b" },
      ].map((metric, i) => (
        <motion.div
          key={metric.label}
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
        >
          <span className="text-xs text-gray-400 w-8 flex-shrink-0">
            {metric.label}
          </span>
          <div
            className="flex-1 h-1.5 rounded-full overflow-hidden"
            style={{ background: "rgba(0,0,0,0.06)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: metric.color }}
              initial={{ width: 0 }}
              animate={{ width: `${metric.value}%` }}
              transition={{
                duration: 1.2,
                delay: 0.8 + i * 0.1,
                ease: "easeOut",
              }}
            />
          </div>
          <span
            className="text-xs font-semibold w-8 text-right"
            style={{ color: metric.color }}
          >
            <AnimatedCounter value={metric.value} />
          </span>
        </motion.div>
      ))}
    </div>
  );
}
