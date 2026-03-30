"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import gsap from "gsap";

/* ── Animated SVG Wave ─────────────────────────── */
function WaveCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef  = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width  = canvas.offsetWidth  * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const waves = [
      { amp: 18, freq: 0.018, speed: 0.022, phase: 0,   color: "rgba(59,130,246,0.18)",  y: 0.55 },
      { amp: 14, freq: 0.024, speed: 0.028, phase: 1.2, color: "rgba(99,102,241,0.14)",  y: 0.62 },
      { amp: 22, freq: 0.014, speed: 0.016, phase: 2.5, color: "rgba(6,182,212,0.12)",   y: 0.48 },
      { amp: 10, freq: 0.032, speed: 0.036, phase: 3.8, color: "rgba(139,92,246,0.10)",  y: 0.70 },
    ];

    let t = 0;
    let raf: number;

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 2) {
          const y = h * wave.y + Math.sin(x * wave.freq + t * wave.speed + wave.phase) * wave.amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = wave.color;
        ctx.fill();
      });

      t++;
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden flex flex-col justify-between"
      style={{
        background: "linear-gradient(160deg, rgba(255,255,255,0.85) 0%, rgba(235,242,255,0.7) 100%)",
        border: "1px solid rgba(255,255,255,0.9)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 8px 32px rgba(59,130,246,0.1)",
      }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ borderRadius: "inherit" }} />

      {/* Content overlay */}
      <div className="relative z-10 p-5">
        <div className="flex items-center gap-2 mb-1">
          <motion.div className="w-2 h-2 rounded-full bg-green-400"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }} />
          <span className="text-[10px] font-bold uppercase tracking-widest text-green-500">Live Analytics</span>
        </div>
        <p className="font-display font-black text-gray-800" style={{ fontSize: "clamp(0.9rem,1.4vw,1.1rem)" }}>
          Campaign Performance
        </p>
      </div>

      {/* Stats at bottom */}
      <div className="relative z-10 p-5 flex items-end justify-between">
        <div>
          <p className="font-display font-black text-3xl text-gray-900" style={{ letterSpacing: "-0.03em" }}>+120%</p>
          <p className="text-xs text-gray-400 mt-0.5">Engagement this month</p>
        </div>
        <div className="text-right">
          <p className="font-bold text-lg text-blue-500">3.9M</p>
          <p className="text-xs text-gray-400">Monthly visits</p>
        </div>
      </div>
    </div>
  );
}

/* ── Project Image Card ─────────────────────────── */
function ProjectImageCard() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.55)",
        border: "1px solid rgba(255,255,255,0.85)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 8px 32px rgba(100,120,180,0.12)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>

      {/* Full-bleed image */}
      <motion.div className="absolute inset-0" animate={{ scale: hovered ? 1.04 : 1 }} transition={{ duration: 0.6, ease: [0.25,0.46,0.45,0.94] }}>
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85&auto=format&fit=crop"
          alt="Project"
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.75) saturate(0.9)" }}
        />
      </motion.div>

      {/* Glass overlay bottom */}
      <div className="absolute inset-x-0 bottom-0 p-4 z-10"
        style={{ background: "linear-gradient(to top, rgba(15,22,35,0.65) 0%, transparent 100%)" }}>
        <div className="flex items-center gap-2 mb-1">
          <motion.div className="w-1.5 h-1.5 rounded-full bg-green-400"
            animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
          <span className="text-[10px] font-bold uppercase tracking-widest text-green-300">Live Project</span>
        </div>
        <p className="font-display font-bold text-white text-sm">E-commerce Redesign</p>
        <p className="text-[10px] text-white/50 mt-0.5">www.yourproject.com</p>
      </div>

      {/* Hover glass pill */}
      <motion.div
        className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full text-xs font-semibold"
        style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.35)", color: "white" }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : -8 }}
        transition={{ duration: 0.3 }}>
        View Case Study →
      </motion.div>
    </div>
  );
}

/* ── Analytics Mini Card ─────────────────────────── */
function AnalyticsMiniCard() {
  const chartData = [40, 55, 35, 65, 50, 75, 60, 85, 70, 90, 78, 95];
  const width = 160; const height = 48;
  const points = chartData.map((v, i) => ({ x: (i / (chartData.length - 1)) * width, y: height - (v / 100) * height }));
  const pathD = points.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = points[i - 1]; const cpx = (prev.x + p.x) / 2;
    return `${acc} C ${cpx} ${prev.y}, ${cpx} ${p.y}, ${p.x} ${p.y}`;
  }, "");

  return (
    <div className="relative w-full h-full rounded-2xl p-4 flex flex-col justify-between overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.65)",
        border: "1px solid rgba(255,255,255,0.9)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 4px 20px rgba(100,120,180,0.1)",
      }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="font-display font-bold text-gray-800 text-sm">Analytics</p>
          <p className="text-[10px] text-gray-400">Engagement</p>
        </div>
        <span className="px-2 py-1 rounded-lg text-xs font-bold text-green-600" style={{ background: "rgba(34,197,94,0.1)" }}>+120%</span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height: 48 }}>
        <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"/><stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/></linearGradient></defs>
        <path d={`${pathD} L ${width} ${height} L 0 ${height} Z`} fill="url(#cg)" />
        <motion.path d={pathD} fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.8, ease: "easeOut" }} />
        <motion.circle cx={points[points.length-1].x} cy={points[points.length-1].y} r="3.5"
          fill="white" stroke="#3b82f6" strokeWidth="2"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.6, type: "spring" }} />
      </svg>

      <div className="grid grid-cols-3 gap-1.5">
        {[{v:"48%",l:"Conv."},{v:"0—",l:"Rate"},{v:"3.9M",l:"Visits"}].map(s=>(
          <div key={s.l} className="text-center rounded-lg py-1.5" style={{ background: "rgba(59,130,246,0.06)" }}>
            <p className="font-bold text-xs text-blue-600">{s.v}</p>
            <p className="text-[9px] text-gray-400">{s.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Performance Card ─────────────────────────── */
function PerformanceMiniCard() {
  const [count, setCount] = useState(0);
  const circumference = 2 * Math.PI * 28;
  const offset = circumference - (count / 100) * circumference;

  useEffect(() => {
    const start = Date.now();
    const duration = 1800;
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.round(97 * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(tick);
    };
    const timer = setTimeout(() => requestAnimationFrame(tick), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full rounded-2xl p-4 flex flex-col justify-between overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.65)",
        border: "1px solid rgba(255,255,255,0.9)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 4px 20px rgba(100,120,180,0.1)",
      }}>
      <p className="font-display font-bold text-gray-800 text-sm">Performance</p>

      <div className="flex items-center gap-4">
        <div>
          <p className="font-display font-black text-4xl text-gray-900" style={{ letterSpacing: "-0.04em" }}>98</p>
          <p className="text-[10px] text-gray-400">/100 Speed</p>
        </div>
        <div className="relative flex-shrink-0">
          <svg width="72" height="72" viewBox="0 0 72 72">
            <circle cx="36" cy="36" r="28" fill="none" stroke="rgba(59,130,246,0.1)" strokeWidth="6" />
            <motion.circle cx="36" cy="36" r="28" fill="none" stroke="#3b82f6" strokeWidth="6"
              strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
              transform="rotate(-90 36 36)"
              style={{ filter: "drop-shadow(0 0 6px rgba(59,130,246,0.5))" }}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.8, delay: 0.6, ease: "easeOut" }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display font-black text-lg text-blue-500">{count}</span>
          </div>
        </div>
      </div>

      {/* Progress bars */}
      <div className="space-y-1.5">
        {[{l:"FCP",v:95,c:"#3b82f6"},{l:"LCP",v:88,c:"#6366f1"},{l:"CLS",v:99,c:"#10b981"}].map((m,i)=>(
          <div key={m.l} className="flex items-center gap-2">
            <span className="text-[9px] text-gray-400 w-6">{m.l}</span>
            <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.05)" }}>
              <motion.div className="h-full rounded-full" style={{ background: m.c }}
                initial={{ width: 0 }} animate={{ width: `${m.v}%` }}
                transition={{ duration: 1, delay: 1 + i * 0.1, ease: "easeOut" }} />
            </div>
            <span className="text-[9px] font-semibold" style={{ color: m.c }}>{m.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Branding Card ─────────────────────────── */
function BrandingMiniCard() {
  const swatches = ["#3b82f6","#6366f1","#8b5cf6","#a78bfa"];
  const [hov, setHov] = useState<number|null>(null);

  return (
    <div className="relative w-full h-full rounded-2xl p-4 flex flex-col gap-3 overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.65)",
        border: "1px solid rgba(255,255,255,0.9)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 4px 20px rgba(100,120,180,0.1)",
      }}>
      <p className="font-display font-bold text-gray-800 text-sm">Branding & Identity</p>

      {/* Logo area */}
      <div className="flex-1 rounded-xl flex items-center justify-center gap-2"
        style={{ background: "rgba(247,248,252,0.8)", border: "1px solid rgba(255,255,255,0.8)" }}>
        <motion.div className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)", boxShadow: "0 4px 12px rgba(99,102,241,0.4)" }}
          animate={{ rotateY: [0,360] }} transition={{ duration: 4, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
          </svg>
        </motion.div>
        <div>
          <p className="font-display font-black text-gray-800 text-xs leading-none">DEVDIGIT</p>
          <p className="text-[8px] text-gray-400 tracking-widest">SOLUTIONS</p>
        </div>
      </div>

      {/* Swatches */}
      <div className="flex gap-1.5">
        {swatches.map((c, i) => (
          <motion.div key={i} className="flex-1 h-5 rounded-lg cursor-pointer"
            style={{ background: c }}
            animate={{ scale: hov === i ? 1.2 : 1, y: hov === i ? -2 : 0, boxShadow: hov === i ? `0 6px 16px ${c}55` : "none" }}
            onHoverStart={() => setHov(i)} onHoverEnd={() => setHov(null)}
            transition={{ type: "spring", stiffness: 400, damping: 20 }} />
        ))}
      </div>

      <motion.button className="text-xs font-semibold text-blue-500 text-left flex items-center gap-1"
        whileHover={{ x: 3 }} transition={{ type: "spring", stiffness: 400 }}>
        Read Case Study →
      </motion.button>
    </div>
  );
}

/* ── Client Feedback Card ─────────────────────────── */
function FeedbackMiniCard() {
  return (
    <div className="relative w-full h-full rounded-2xl p-4 flex flex-col justify-between overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.65)",
        border: "1px solid rgba(255,255,255,0.9)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 4px 20px rgba(100,120,180,0.1)",
      }}>
      <div className="flex items-start justify-between">
        <p className="font-display font-bold text-gray-800 text-sm">Client Feedback</p>
        <div className="absolute top-3 right-4 font-display font-black text-5xl leading-none pointer-events-none select-none" style={{ color: "rgba(99,102,241,0.06)" }}>"</div>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed flex-1 mt-2">
        Amazing experience working with this team. They transformed our website beyond expectations.
      </p>

      <div className="mt-3 pt-3 border-t border-white/50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-xs flex-shrink-0"
            style={{ background: "linear-gradient(135deg,#f093fb,#f5a623)" }}>E</div>
          <div className="flex-1">
            <p className="font-semibold text-gray-800 text-xs">Emily Carter</p>
            <p className="text-[10px] text-gray-400">Founder</p>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-2">
          {[1,2,3,4,5].map(s => (
            <motion.svg key={s} width="11" height="11" viewBox="0 0 24 24"
              fill={s<=4?"#fbbf24":"#e5e7eb"}
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ delay: 1.2 + s*0.05, type: "spring", stiffness: 400 }}>
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
            </motion.svg>
          ))}
          <span className="text-[10px] text-rose-400 font-semibold ml-1">106k ♥</span>
        </div>
      </div>
    </div>
  );
}

/* ── MAIN BENTO HERO ─────────────────────────── */
export function HomeBento() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;
    gsap.fromTo(titleRef.current.querySelectorAll(".hero-word"),
      { y: 70, opacity: 0, rotateX: -50 },
      { y: 0, opacity: 1, rotateX: 0, stagger: 0.08, duration: 1, ease: "power4.out", delay: 0.2 }
    );
  }, []);

  return (
    <div className="p-3 lg:p-4 h-full" style={{ minHeight: "calc(100vh - 60px)" }}>
      {/* ── Top hero text strip ── */}
      <motion.div
        className="relative rounded-2xl p-6 mb-3 overflow-hidden"
        style={{
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          border: "1px solid rgba(255,255,255,0.9)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 8px 40px rgba(100,120,180,0.1)",
        }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Subtle glass sheen */}
        <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%)" }} />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 relative z-10">
          <div>
            <h1 ref={titleRef} className="font-display font-black leading-tight mb-3"
              style={{ fontSize: "clamp(1.9rem,3.5vw,2.9rem)", letterSpacing: "-0.03em", color: "#0f1623", perspective: "1000px" }}>
              {["We design,", "build, and", "optimize", "digital products."].map((w, i) => (
                <span key={i} className="hero-word block opacity-0">
                  {w === "optimize" ? <span className="text-gradient">optimize</span> : w}
                </span>
              ))}
            </h1>
            <motion.p className="text-gray-500 text-sm max-w-sm"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}>
              High-performance websites that engage and convert.
            </motion.p>
          </div>

          <motion.div className="flex items-center gap-3 flex-shrink-0"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.5 }}>
            <motion.button className="btn-secondary px-5 py-2.5 rounded-xl text-sm font-semibold border border-gray-200/60"
              whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
              View Work
            </motion.button>
            <motion.button className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold"
              whileHover={{ scale: 1.05, y: -2, boxShadow: "0 12px 30px rgba(99,102,241,0.4)" }}
              whileTap={{ scale: 0.97 }}>
              Hire Us
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Main bento grid ── */}
      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "auto auto",
        }}
      >
        {/* Cell 1: Wave analytics — tall left, spans 1 col, 2 rows */}
        <motion.div
          style={{ gridColumn: "1", gridRow: "1 / 3", minHeight: 340 }}
          initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.25,0.46,0.45,0.94] }}
        >
          <div className="h-full" style={{
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.88)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 8px 32px rgba(100,120,180,0.12)",
            borderRadius: 16,
            overflow: "hidden",
          }}>
            <WaveCard />
          </div>
        </motion.div>

        {/* Cell 2: Project image — spans 1 col, 2 rows (center) — taller */}
        <motion.div
          style={{ gridColumn: "2", gridRow: "1 / 3", minHeight: 340 }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.25,0.46,0.45,0.94] }}
        >
          <div className="h-full" style={{
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderRadius: 16,
            overflow: "hidden",
          }}>
            <ProjectImageCard />
          </div>
        </motion.div>

        {/* Cell 3: Analytics mini (top right) */}
        <motion.div
          style={{ gridColumn: "3", gridRow: "1", minHeight: 165 }}
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.25,0.46,0.45,0.94] }}
        >
          <div className="h-full" style={{
            backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
            borderRadius: 16, overflow: "hidden",
          }}>
            <AnalyticsMiniCard />
          </div>
        </motion.div>

        {/* Cell 4: Performance (bottom right) */}
        <motion.div
          style={{ gridColumn: "3", gridRow: "2", minHeight: 165 }}
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.25,0.46,0.45,0.94] }}
        >
          <div className="h-full" style={{
            backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
            borderRadius: 16, overflow: "hidden",
          }}>
            <PerformanceMiniCard />
          </div>
        </motion.div>
      </div>

      {/* ── Bottom row: branding + feedback ── */}
      <div className="grid grid-cols-2 gap-3 mt-3 pb-4">
        <motion.div style={{ minHeight: 170 }}
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.25,0.46,0.45,0.94] }}>
          <div className="h-full" style={{ backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", borderRadius: 16, overflow: "hidden" }}>
            <BrandingMiniCard />
          </div>
        </motion.div>
        <motion.div style={{ minHeight: 170 }}
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62, ease: [0.25,0.46,0.45,0.94] }}>
          <div className="h-full" style={{ backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", borderRadius: 16, overflow: "hidden" }}>
            <FeedbackMiniCard />
          </div>
        </motion.div>
      </div>
    </div>
  );
}