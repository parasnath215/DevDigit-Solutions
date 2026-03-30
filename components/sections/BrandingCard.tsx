"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const colorSwatches = [
  { hex: "#3b82f6", label: "#3B82F6" },
  { hex: "#6366f1", label: "#6366F1" },
  { hex: "#8b5cf6", label: "#8B5CF6" },
  { hex: "#a78bfa", label: "#A78BFA" },
];

export function BrandingCard() {
  const [hoveredSwatch, setHoveredSwatch] = useState<number | null>(null);

  return (
    <div className="glass-card p-5 h-full flex flex-col gap-4 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div
        className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-display font-bold text-gray-800 text-base">
            Branding & Identity
          </h3>
        </div>
        <motion.div
          className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
          style={{
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(255,255,255,0.9)",
          }}
          whileHover={{ scale: 1.1, rotate: 10 }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6b7280"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.07 4.93l-1.41 1.41M5.34 18.66l-1.41 1.41M2 12H4M20 12h2M5.34 5.34L6.75 6.75M17.25 17.25l1.41 1.41M12 2v2M12 20v2" />
          </svg>
        </motion.div>
      </div>

      {/* Logo showcase */}
      <motion.div
        className="rounded-xl p-4 flex items-center justify-center relative overflow-hidden"
        style={{
          background: "rgba(255,255,255,0.5)",
          border: "1px solid rgba(255,255,255,0.8)",
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {/* Logo mark */}
        <div className="flex items-center gap-2">
          <motion.div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #3b82f6, #6366f1)",
              boxShadow: "0 4px 12px rgba(99,102,241,0.4)",
            }}
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 1v4M12 19v4" />
              <path d="M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83" />
              <path d="M1 12h4M19 12h4" />
              <path d="M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
            </svg>
          </motion.div>
          <div>
            <p className="font-display font-bold text-gray-800 text-sm leading-none">
              DEVDIGIT
            </p>
            <p className="text-[8px] text-gray-400 tracking-widest">
              SOLUTIONS
            </p>
          </div>
        </div>
      </motion.div>

      {/* Color palette */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          {colorSwatches.map((swatch, i) => (
            <motion.div
              key={i}
              className="flex-1 relative cursor-pointer"
              onHoverStart={() => setHoveredSwatch(i)}
              onHoverEnd={() => setHoveredSwatch(null)}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
            >
              <motion.div
                className="h-6 rounded-lg"
                style={{ background: swatch.hex }}
                animate={{
                  scale: hoveredSwatch === i ? 1.15 : 1,
                  y: hoveredSwatch === i ? -3 : 0,
                  boxShadow:
                    hoveredSwatch === i
                      ? `0 8px 20px ${swatch.hex}66`
                      : "none",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              />
            </motion.div>
          ))}
        </div>

        {/* Hex codes */}
        <div className="flex gap-2">
          {colorSwatches.map((swatch, i) => (
            <motion.p
              key={i}
              className="flex-1 text-center text-[9px] text-gray-400 font-mono"
              animate={{
                color: hoveredSwatch === i ? swatch.hex : "#9ca3af",
                fontWeight: hoveredSwatch === i ? "600" : "400",
              }}
            >
              {swatch.label}
            </motion.p>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.button
        className="mt-auto flex items-center gap-1.5 text-xs font-semibold text-blue-500 hover:text-blue-600"
        whileHover={{ x: 3 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        Read Case Study
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </motion.button>
    </div>
  );
}
