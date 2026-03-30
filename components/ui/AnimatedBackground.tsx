"use client";

/**
 * FIX: Hydration mismatch on AnimatedBackground
 *
 * The error occurs because Math.random() produces different values on
 * server (SSR) vs client — React then complains the style props don't match.
 *
 * Solution: generate the random particles only on the CLIENT, inside a
 * useEffect or with a `mounted` guard, so the server renders nothing and
 * the client renders the randomised particles without any mismatch.
 *
 * Drop-in replacement for your existing AnimatedBackground component.
 */

import { useEffect, useRef, useState } from "react";

interface Particle {
  width: number;
  height: number;
  background: string;
  left: string;
  top: string;
  filter: string;
}

function generateParticles(count = 60): Particle[] {
  return Array.from({ length: count }, () => {
    const size    = Math.random() * 4 + 0.5;
    const opacity = Math.random() * 0.3 + 0.05;
    // tweak the colour to suit your palette
    const r = 56, g = 189, b = 248;
    return {
      width:      size,
      height:     size,
      background: `rgba(${r}, ${g}, ${b}, ${opacity})`,
      left:       `${Math.random() * 100}%`,
      top:        `${Math.random() * 100}%`,
      filter:     "blur(0.5px)",
    };
  });
}

export function AnimatedBackground() {
  // `particles` is undefined during SSR — no output, no mismatch.
  const [particles, setParticles] = useState<Particle[] | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only runs in the browser, so values will always match.
    setParticles(generateParticles(60));
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {particles?.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            borderRadius: "50%",
            width:      `${p.width}px`,
            height:     `${p.height}px`,
            background: p.background,
            left:       p.left,
            top:        p.top,
            filter:     p.filter,
            // Optional: gentle float animation via CSS
            animation: `floatParticle ${6 + (i % 5) * 1.5}s ease-in-out ${(i % 7) * 0.4}s infinite alternate`,
            willChange: "transform",
          }}
        />
      ))}

      <style>{`
        @keyframes floatParticle {
          from { transform: translateY(0px) translateX(0px); }
          to   { transform: translateY(-18px) translateX(8px); }
        }
      `}</style>
    </div>
  );
}