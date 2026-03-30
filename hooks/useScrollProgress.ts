"use client";

import { useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

// Correctly typed version
export function useScrollProgress(offset: any = ["start end", "end start"]) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: ref, 
    offset: offset 
  });
  return { ref, scrollYProgress };
}

export function useParallax(scrollYProgress: MotionValue<number>, distance = 80) {
  return useTransform(scrollYProgress, [0, 1], [-distance, distance]);
}