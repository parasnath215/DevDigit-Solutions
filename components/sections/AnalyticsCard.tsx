"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

const chartData = [25, 30, 28, 35, 42, 38, 45, 52, 48, 58, 65, 72, 80, 78, 85, 92];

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

export function AnalyticsCard() {
  const chartRef = useRef<SVGSVGElement>(null);

  // Generate straight line segments for stock-style chart (no curves)
  const width = 400;
  const height = 80;
  const points = chartData.map((val, i) => ({
    x: (i / (chartData.length - 1)) * width,
    y: height - (val / 100) * height,
  }));

  // Create straight line path (L for straight lines, no bezier curves)
  const pathD = points.reduce((acc, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    return `${acc} L ${point.x} ${point.y}`;
  }, "");

  const areaPath = `${pathD} L ${width} ${height} L 0 ${height} Z`;

  return (
    <div className="glass-card p-5 h-full w-full aspect-[2/1] flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-display font-bold text-gray-800 text-base">
            Analytics
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Performance Growth</p>
        </div>
        <motion.div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold text-green-600"
          style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, delay: 0.5 }}
        >
          <motion.span
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ↑
          </motion.span>
          <AnimatedCounter value={284} />%
        </motion.div>
      </div>

      {/* Stock-style chart */}
      <div className="relative flex-1">
        <motion.svg
          ref={chartRef}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full"
          preserveAspectRatio="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Area fill under the line */}
          <motion.path
            d={areaPath}
            fill="url(#chartGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          />
          
          {/* Main line - straight segments for stock look */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
          />
          
          {/* Animated dot at the end (latest value) */}
          <motion.circle
            cx={points[points.length - 1].x}
            cy={points[points.length - 1].y}
            r="4"
            fill="white"
            stroke="#10b981"
            strokeWidth="2.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2.2, type: "spring", stiffness: 300 }}
          />
          
          {/* Pulse ring around the dot */}
          <motion.circle
            cx={points[points.length - 1].x}
            cy={points[points.length - 1].y}
            r="8"
            fill="rgba(16,185,129,0.2)"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1] }}
            transition={{ delay: 2.3, duration: 0.5 }}
          />
        </motion.svg>
      </div>

      {/* Simple metrics at bottom */}
      <motion.div
        className="flex items-center justify-between mt-1 pt-2 border-t border-white/50"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex items-center gap-4">
          <div>
            <p className="text-[10px] text-gray-400">Current Value</p>
            <p className="font-display font-bold text-gray-800 text-sm">
              <AnimatedCounter value={92} />%
            </p>
          </div>
          <div>
            <p className="text-[10px] text-gray-400">Growth</p>
            <p className="font-display font-bold text-green-600 text-sm">
              +<AnimatedCounter value={284} />%
            </p>
          </div>
        </div>
        
        {/* Mini indicator */}
        <motion.div
          className="flex items-center gap-1"
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="text-[10px] text-green-600 font-medium">All-time high</span>
        </motion.div>
      </motion.div>
    </div>
  );
}