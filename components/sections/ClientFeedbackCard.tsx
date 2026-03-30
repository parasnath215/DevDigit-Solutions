"use client";

import { motion } from "framer-motion";

const stars = [1, 2, 3, 4, 5];

export function ClientFeedbackCard() {
  return (
    <div className="glass-card p-5 h-full w-full aspect-square flex flex-col gap-3 relative overflow-hidden">
      {/* Decorative quote mark */}
      <motion.div
        className="absolute top-2 right-3 font-display font-bold text-5xl leading-none pointer-events-none select-none"
        style={{ color: "rgba(99,102,241,0.08)" }}
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
      >
        "
      </motion.div>

      {/* Header */}
      <div className="flex items-start justify-between">
        <h1 className="font-display font-bold text-gray-800 text-md">
          Client Feedback
        </h1>
        <motion.button className="flex gap-1" whileHover={{ scale: 1.1 }}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-gray-300"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </motion.button>
      </div>

      {/* Testimonial text - adjusted for square space */}
      <motion.p
        className="text-gray-600 text-xs leading-relaxed flex-1 line-clamp-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        Amazing experience working with this team. They transformed our website
        beyond expectations.
      </motion.p>

      {/* Reviewer info */}
      <motion.div
        className="flex items-center gap-2.5 pt-2 border-t border-white/50"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        {/* Avatar */}
        <motion.div
          className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 relative"
          style={{
            background: "linear-gradient(135deg, #f093fb 0%, #f5a623 100%)",
            boxShadow: "0 4px 12px rgba(240,147,251,0.4)",
          }}
          whileHover={{ scale: 1.1 }}
        >
          {/* Stylized avatar illustration */}
          <div className="absolute inset-0 flex items-end justify-center">
            <div className="w-5 h-5 rounded-full bg-white/30 absolute bottom-1" />
            <div className="w-8 h-6 rounded-t-full bg-white/20 absolute -bottom-1" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-bold text-xs z-10">E</span>
          </div>
        </motion.div>

        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-800 text-xs">Emily Carter</p>
          <p className="text-[10px] text-gray-400">Founder, Creative Studio</p>
        </div>
      </motion.div>

      {/* Stars + likes */}
      <motion.div
        className="flex items-center justify-between mt-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-0.5">
          {stars.map((star, i) => (
            <motion.svg
              key={star}
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill={star <= 4 ? "#fbbf24" : "#e5e7eb"}
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.9 + i * 0.08,
                type: "spring",
                stiffness: 400,
                damping: 15,
              }}
              whileHover={{ scale: 1.3, rotate: 15 }}
            >
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
            </motion.svg>
          ))}
        </div>

        <motion.div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-semibold"
          style={{
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.2)",
            color: "#ef4444",
          }}
          whileHover={{ scale: 1.05 }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="currentColor"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </motion.svg>
          106k
        </motion.div>
      </motion.div>
    </div>
  );
}