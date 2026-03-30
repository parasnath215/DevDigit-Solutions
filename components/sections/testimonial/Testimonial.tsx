"use client";

import { useState } from "react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Andy Chen",
    role: "CEO at Lumina",
    quote: "The best solution out there. Period. Nothing else even comes close to what they've built.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Marina Costa",
    role: "CEO at Aether",
    quote: "Incredibly simple and intuitive. Got the entire team up and running in minutes.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Pete Harrison",
    role: "CEO at Forge",
    quote: "I've been searching for a solution like this for YEARS. So glad I finally found one!",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: 4,
    name: "Alex Rivera",
    role: "CEO at Nova",
    quote: "My favorite solution on the market. We work 5x faster with this every single day.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 5,
    name: "Jordan Taylor",
    role: "CEO at Oak",
    quote: "I switched 5 years ago and never looked back. Best decision we ever made as a team.",
    avatar: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    id: 6,
    name: "Samira Khan",
    role: "CEO at Verge",
    quote: "Finally, someone who actually understands what businesses need. Game-changer.",
    avatar: "https://randomuser.me/api/portraits/women/89.jpg",
  },
  {
    id: 7,
    name: "Marcus Webb",
    role: "CEO at Caldera",
    quote: "Worth every penny. The ROI has been incredible for our entire operation.",
    avatar: "https://randomuser.me/api/portraits/men/91.jpg",
  },
  {
    id: 8,
    name: "Tessa Ng",
    role: "CEO at Sonder",
    quote: "Clean, fast, reliable. Three words I never thought I'd use for one product.",
    avatar: "https://randomuser.me/api/portraits/women/23.jpg",
  },
  {
    id: 9,
    name: "David Park",
    role: "CEO at Flint",
    quote: "The team behind this actually listens. Features we ask for show up. It's wild.",
    avatar: "https://randomuser.me/api/portraits/men/64.jpg",
  },
  {
    id: 10,
    name: "Nina Schmidt",
    role: "CEO at Pivot",
    quote: "Tried the rest. This is the one. Can't imagine going back to how we worked before.",
    avatar: "https://randomuser.me/api/portraits/women/47.jpg",
  },
];

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(4);
  const [animating, setAnimating] = useState(false);

  const handleSelect = (index: number) => {
    if (index === activeIndex || animating) return;
    setAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setAnimating(false), 550);
  };

  const getCardPosition = (index: number, activeIndex: number) => {
    const offset = index - activeIndex;
    const overlapPercent = 8;
    const cardWidthPercent = 32;
    const step = cardWidthPercent - overlapPercent;
    let leftPercent = 50 + (offset * step) - (cardWidthPercent / 2);
    leftPercent = Math.max(0, Math.min(100 - cardWidthPercent, leftPercent));
    return { leftPercent, cardWidthPercent };
  };

  const getScaleAndOpacity = (distance: number) => {
    const absDistance = Math.abs(distance);
    if (absDistance === 0) return { scale: 1, opacity: 1, zIndex: 30 };
    if (absDistance === 1) return { scale: 0.85, opacity: 0.8, zIndex: 20 };
    if (absDistance === 2) return { scale: 0.7, opacity: 0.55, zIndex: 15 };
    if (absDistance === 3) return { scale: 0.55, opacity: 0.35, zIndex: 10 };
    return { scale: 0.4, opacity: 0.2, zIndex: 5 };
  };

  return (
    <section
      className="relative w-full flex flex-col items-center bg-[#f8f7f4] overflow-hidden py-8 px-4 select-none"
      style={{ minHeight: "400px" }}
    >
      {/* Editorial Heading */}
      <div className="text-center  z-20">
        <div className="flex items-center justify-center gap-3 ">
          <div className="w-12 h-px bg-gray-300" />
          <span className="text-xs font-mono tracking-[0.2em] uppercase text-blue-900">Testimonials</span>
          <div className="w-12 h-px bg-gray-300" />
        </div>
        <h2 className="text-4xl font-light tracking-tight text-blue-400" style={{ fontFamily: "'Georgia', serif" }}>
          Kind words from
        </h2>
        <h2 className="text-4xl font-light tracking-tight text-gray-800 mt-1" style={{ fontFamily: "'Georgia', serif" }}>
          <span className="font-semibold">people we've worked with</span>
        </h2>
      </div>

      {/* Cards row */}
      <div className="relative w-full max-w-7xl mx-auto" style={{ height: "400px" }}>
        {testimonials.map((t, i) => {
          const isActive = i === activeIndex;
          const distance = Math.abs(i - activeIndex);
          const { scale, opacity, zIndex } = getScaleAndOpacity(distance);
          const { leftPercent, cardWidthPercent } = getCardPosition(i, activeIndex);

          return (
            <div
              key={t.id}
              onClick={() => handleSelect(i)}
              className="absolute cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.34,1.2,0.64,1)]"
              style={{
                width: `${cardWidthPercent}%`,
                maxWidth: "480px",
                left: `${leftPercent}%`,
                top: "50%",
                transform: `translateY(-50%) scale(${scale})`,
                zIndex: isActive ? 40 : zIndex,
                opacity,
                pointerEvents: isActive ? "none" : "auto",
                transition: "all 0.5s cubic-bezier(0.34, 1.2, 0.64, 1)",
              }}
            >
              {/* Letter Card with Folded Corner */}
              <div className="relative">
                {/* Main card */}
                <div
                  className="relative bg-white"
                  style={{
                    borderRadius: "4px",
                    padding: "28px",
                    boxShadow: isActive
                      ? "0 20px 40px -12px rgba(0,0,0,0.15), 0 1px 2px rgba(0,0,0,0.05)"
                      : "0 4px 12px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.03)",
                    border: "1px solid #e8e8e8",
                  }}
                >
                  {/* Quotation mark */}
                  <div className="mb-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 11H6C5.46957 11 4.96086 10.7893 4.58579 10.4142C4.21071 10.0391 4 9.53043 4 9V7C4 6.46957 4.21071 5.96086 4.58579 5.58579C4.96086 5.21071 5.46957 5 6 5H8C8.53043 5 9.03914 5.21071 9.41421 5.58579C9.78929 5.96086 10 6.46957 10 7V16C10 16.5304 9.78929 17.0391 9.41421 17.4142C9.03914 17.7893 8.53043 18 8 18H6" stroke={isActive ? "#4040E8" : "#ccc"} strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M20 11H16C15.4696 11 14.9609 10.7893 14.5858 10.4142C14.2107 10.0391 14 9.53043 14 9V7C14 6.46957 14.2107 5.96086 14.5858 5.58579C14.9609 5.21071 15.4696 5 16 5H18C18.5304 5 19.0391 5.21071 19.4142 5.58579C19.7893 5.96086 20 6.46957 20 7V16C20 16.5304 19.7893 17.0391 19.4142 17.4142C19.0391 17.7893 18.5304 18 18 18H16" stroke={isActive ? "#4040E8" : "#ccc"} strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>

                  {/* Quote text */}
                  <p
                    className="text-base leading-relaxed mb-6"
                    style={{
                      fontFamily: "'Georgia', serif",
                      color: isActive ? "#1a1a1a" : "#4a4a4a",
                      fontSize: "0.95rem",
                      lineHeight: "1.6",
                      display: "-webkit-box",
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: "vertical" as const,
                      overflow: "hidden",
                    }}
                  >
                    {t.quote}
                  </p>

                  {/* Divider */}
                  <div className="w-12 h-px bg-gray-200 mb-4" />

                  {/* Attribution */}
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 object-cover rounded-full"
                      style={{ border: "1px solid #e8e8e8" }}
                    />
                    <div>
                      <p className="text-sm font-medium" style={{ fontFamily: "'Georgia', serif", color: isActive ? "#1a1a1a" : "#333" }}>
                        {t.name}
                      </p>
                      <p className="text-xs" style={{ fontFamily: "'Georgia', serif", color: "#999", fontStyle: "italic" }}>
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Folded corner (dog-ear) */}
                <div
                  className="absolute top-0 right-0 w-10 h-10 overflow-hidden pointer-events-none"
                  style={{ zIndex: 5 }}
                >
                  {/* The fold triangle */}
                  <div
                    className="absolute top-0 right-0 w-full h-full"
                    style={{
                      background: "linear-gradient(135deg, transparent 0%, transparent 50%, #f0f0f0 50%, #e8e8e8 100%)",
                    }}
                  />
                  {/* Subtle shadow line on fold */}
                  <div
                    className="absolute top-0 right-0 w-px h-10"
                    style={{
                      background: "linear-gradient(to bottom, rgba(0,0,0,0.06), transparent)",
                      transform: "rotate(45deg)",
                      transformOrigin: "top right",
                    }}
                  />
                </div>

                {/* Inner page shadow (depth effect) */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-sm"
                  style={{
                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.02)",
                    borderRadius: "4px",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Dot indicators */}
      <div className="flex gap-2 z-20">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === activeIndex ? "28px" : "4px",
              height: "4px",
              backgroundColor: i === activeIndex ? "#4040E8" : "#d0d0d0",
            }}
          />
        ))}
      </div>
    </section>
  );
}