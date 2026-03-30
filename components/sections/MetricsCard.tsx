"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

function AnimatedCounter({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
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
      onUpdate() {
        setCount(Math.round(controls.val));
      },
    });
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

export function MetricsCard() {
  return (
    <div className="glass-card p-5 h-full w-full aspect-[2/1] flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-auto">
        <div>
          <h3 className="font-display font-bold text-gray-800 text-base">
            Total Revenue
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Last 30 days</p>
        </div>
        <motion.div
          className="w-2 h-2 rounded-full bg-blue-500"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </div>

      {/* Big Blue Metric */}
      <motion.div
        className="flex-1 flex flex-col items-center justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      >
        <p className="font-display font-bold text-6xl text-blue-600">
          $<AnimatedCounter value={284} />
          <span className="text-2xl text-gray-400">k</span>
        </p>
        
        
      </motion.div>
    </div>
  );
}