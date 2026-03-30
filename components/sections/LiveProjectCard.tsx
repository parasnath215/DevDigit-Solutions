"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export function LiveProjectCard() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative overflow-hidden group cursor-pointer"
      style={{
        background: "rgba(255, 255, 255, 0.4)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderRadius: "24px",
        border: "1px solid rgba(255, 255, 255, 0.6)",
        padding: "24px",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.07)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Header Section */}
      <div className="flex flex-col gap-1 mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold text-gray-800 tracking-tight">
            Live Project
          </h3>
          <motion.div
            className="w-2 h-2 rounded-full bg-blue-500"
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
        <p className="text-gray-500 text-sm">E-commerce Redesign</p>
      </div>

      {/* Main Mockup Area */}
      <div className="relative w-full aspect-[16/9] -mt-40 -mb-8 flex items-center justify-center">
        <motion.div
          className="relative w-full h-full flex items-end justify-center"
          animate={{ 
            y: hovered ? -5 : 0,
            scale: hovered ? 1.02 : 1 
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          {/* Replace this div with your <img> tag if you have the mockup image */}
          <div className="w-full h-full -mr-48 overflow-hidden bg-transparent flex items-end justify-items-end ">
             <img 
               src="/screen.png" 
               alt="Project Showcase"
               className="w-full h-full object-contain "
             />
          </div>
        </motion.div>
      </div>

      {/* Footer Info Section */}
      <div className="flex flex-col gap-4 -mt-12">
        <div className="flex items-baseline gap-2">
          <span className="font-bold text-gray-800">E-commerce Redesign</span>
          <span className="text-gray-300 text-xs">•</span>
          <span className="text-gray-400 text-xs font-medium">www.yourproject.com</span>
          
          <span className="text-gray-400 text-xs font-medium"><motion.button
            className="flex items-center gap-2 text-sm font-bold text-gray-500 group-hover:text-gray-800 transition-colors"
          >
            View Case Study
            <motion.span
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.span>
          </motion.button></span>
        </div>

        
      </div>

      {/* Subtle Background Glow */}
      <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-200/20 blur-[80px] pointer-events-none rounded-full" />
    </div>
  );
}