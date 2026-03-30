"use client";

import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import InfiniteMenu from './InfiniteMenu';
import { Footer } from "../Footer";
import gsap from "gsap";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const projects = [
  {
    id: "01",
    client: "Luminary",
    category: "Brand + Website",
    year: "2024",
    headline: "A VC-backed fintech that needed to look as serious as its ambition.",
    outcome: "+340% increase in investor enquiries after launch.",
    tags: ["Branding", "Next.js", "Motion Design"],
    color: "#3b82f6",
    light: "rgba(59,130,246,0.06)",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85&auto=format&fit=crop",
    span: "lg:col-span-2",
    aspect: "aspect-[16/9]",
  },
  {
    id: "02",
    client: "Arca",
    category: "E-commerce",
    year: "2024",
    headline: "Luxury outdoor furniture brand — zero compromise on craft or performance.",
    outcome: "4.2s → 0.9s LCP. Revenue up 180% in 60 days.",
    tags: ["Shopify", "Custom Theme", "CRO"],
    color: "#10b981",
    light: "rgba(16,185,129,0.06)",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85&auto=format&fit=crop",
    span: "lg:col-span-1",
    aspect: "aspect-[4/5]",
  },
  {
    id: "03",
    client: "Dossier",
    category: "Web Application",
    year: "2023",
    headline: "A document intelligence platform that lawyers actually want to use.",
    outcome: "0→12,000 users in first quarter post-launch.",
    tags: ["React", "Node.js", "AI Integration"],
    color: "#8b5cf6",
    light: "rgba(139,92,246,0.06)",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=85&auto=format&fit=crop",
    span: "lg:col-span-1",
    aspect: "aspect-[4/5]",
  },
  {
    id: "04",
    client: "Solana Ventures",
    category: "Brand + Digital",
    year: "2023",
    headline: "Positioning a crypto fund as a long-term institutional player.",
    outcome: "Featured in Forbes, Wired, and TechCrunch week one.",
    tags: ["Brand Strategy", "Web Design", "PR Assets"],
    color: "#f59e0b",
    light: "rgba(245,158,11,0.06)",
    img: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=1200&q=85&auto=format&fit=crop",
    span: "lg:col-span-2",
    aspect: "aspect-[21/9]",
  },
  {
    id: "05",
    client: "Terrain",
    category: "Mobile App",
    year: "2023",
    headline: "Hiking companion that turns trail data into a visual adventure.",
    outcome: "4.8★ App Store rating. 80k downloads in 6 months.",
    tags: ["React Native", "Mapbox", "Motion"],
    color: "#06b6d4",
    light: "rgba(6,182,212,0.06)",
    img: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=85&auto=format&fit=crop",
    span: "lg:col-span-1",
    aspect: "aspect-[4/5]",
  },
  {
    id: "06",
    client: "Fable Studio",
    category: "Marketing Site",
    year: "2022",
    headline: "An animation studio site as expressive as the work it showcases.",
    outcome: "Awwwards SOTD. Client roster doubled in 3 months.",
    tags: ["GSAP", "Three.js", "Webflow"],
    color: "#ec4899",
    light: "rgba(236,72,153,0.06)",
    img: "https://images.unsplash.com/photo-1536240478700-b869ad10e2ab?w=900&q=85&auto=format&fit=crop",
    span: "lg:col-span-1",
    aspect: "aspect-[4/5]",
  },
];

const stats = [
  { num: "120+", label: "Projects Delivered" },
  { num: "98%",  label: "Client Retention" },
  { num: "3.9M", label: "Monthly Visits Driven" },
  { num: "42",   label: "Awards & Features" },
];

const filters = ["All", "Brand", "Website", "E-commerce", "Application", "Mobile"];

const testimonials = [
  {
    quote: "The rarest agency I've worked with — they pushed back when our brief was wrong and delivered something better than we imagined.",
    name: "Priya Nair",
    role: "Chief Marketing Officer, Luminary",
    color: "#3b82f6",
  },
  {
    quote: "We went from embarrassed to proud of our digital presence in eight weeks. The ROI was visible in the first month.",
    name: "Tobias Feld",
    role: "Co-Founder, Arca",
    color: "#10b981",
  },
  {
    quote: "They speak both design and engineering fluently — no handoff friction, no compromises. Just exceptional output.",
    name: "Claire Oduya",
    role: "Head of Product, Dossier",
    color: "#8b5cf6",
  },
];

const menuItems = [
  {
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=600&fit=crop&sat=-100&bright=105',
    link: 'https://google.com/',
    title: 'AI Development',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=600&fit=crop&sat=100',
    link: 'https://google.com/',
    title: 'Web Development',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop',
    link: 'https://google.com/',
    title: 'Digital Agency',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop&sat=100',
    link: 'https://google.com/',
    title: 'Creative Studio',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=600&fit=crop&sat=100',
    link: 'https://google.com/',
    title: 'Motion Graphics',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=600&fit=crop',
    link: 'https://google.com/',
    title: 'Tech Innovation',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&h=600&fit=crop&sat=100',
    link: 'https://google.com/',
    title: 'React Ecosystem',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=600&fit=crop',
    link: 'https://google.com/',
    title: 'AI & Automation',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=600&fit=crop',
    link: 'https://google.com/',
    title: 'Mobile Apps',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=600&h=600&fit=crop&sat=100',
    link: 'https://google.com/',
    title: 'E-commerce',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=600&h=600&fit=crop',
    link: 'https://google.com/',
    title: '3D Animation',
    description: ''
  },
  {
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=600&fit=crop',
    link: 'https://google.com/',
    title: 'Cloud & DevOps',
    description: ''
  }
];
/* ─────────────────────────────────────────────
   WORK HERO - Updated with previous component style
───────────────────────────────────────────── */

function WorkHero() {
  const ref = useRef<HTMLDivElement>(null);
  //const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  useEffect(() => {
      if (!titleRef.current) return;
      const words = titleRef.current.querySelectorAll(".word");
      gsap.fromTo(
        words,
        { y: 100, opacity: 0, skewY: 8 },
        { y: 0, opacity: 1, skewY: 0, stagger: 0.09, duration: 1.1, ease: "expo.out", delay: 0.3 }
      );
    }, []);
  

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  const wordVariants = {
    hidden: { y: 110, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.9, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
  };

  const statVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, delay: 0.5 + i * 0.08, ease: "easeOut" },
    }),
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Parallax BG */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        {/* Neon orbs */}
        
       
        
              </motion.div>

      {/* Hero content */}
      
        {/* Title */}
        <h1
          ref={titleRef}
          className="font-display font-black leading-[0.95] px-12 py 12 mt-10 mb-6 overflow-hidden"
          style={{ fontSize: "clamp(2.8rem,8vw,6.5rem)" }}
        >
          {["Glimpses", "of what we've", "built"].map((word, wi) => (
            <div key={wi} className="block overflow-hidden">
              <span
                className="word inline-block opacity-0"
                style={
                  wi === 1
                    ? {
                        background: "linear-gradient(135deg,#00d4ff,#4f8fff)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        filter: "drop-shadow(0 0 25px rgba(0,212,255,0.5))",
                      }
                    : wi === 2
                    ? {
                        background: "linear-gradient(135deg,#a855f7,#f472b6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }
                    : { color: "#0f1623" }
                }
              >
                {word}
              </span>
            </div>
          ))}
        </h1>

        {/* Subline */}
        <motion.p
          className="text-lg text-gray-500 max-w-lg px-12 mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          We'd love to hear about your vision. Drop us a message and we'll respond within{" "}
          <span className="font-semibold text-gray-700">2 business hours</span>.
        </motion.p>


        
      
    </section>
  );
}

/* ─────────────────────────────────────────────
   INFINITE MENU SECTION - Added in center
───────────────────────────────────────────── */

function InfiniteMenuSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const headingVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { y: 80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <section
      ref={ref}
      className="relative px-0 lg:px-0 xl:px-0 py-0 overflow-hidden"
      style={{ background: "#ffffff", borderTop: "1px solid rgba(225, 233, 247, 0.98)" }}
    >
      
      <motion.div
        className="mb-16 text-center"
        variants={headingVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div
          className="h-px mb-8 mx-auto"
          style={{ background: "linear-gradient(90deg, transparent, rgba(213, 223, 238, 0.94), transparent)", maxWidth: 200 }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        {["Our", "expertise."].map((w, i) => (
          <motion.span
            key={i}
            variants={wordVariants}
            className="font-display font-black block leading-none"
            style={{ fontSize: "clamp(2.8rem,6vw,5.5rem)", letterSpacing: "-0.03em", color: "#0f1623" }}
          >
            {w}
          </motion.span>
        ))}
        <motion.p
          variants={wordVariants}
          className="text-lg leading-relaxed mt-4"
          style={{ color: "#4a5568", maxWidth: 500, margin: "0 auto" }}
        >
          Explore our capabilities across design, development, and strategy.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        style={{ height: '600px', position: 'relative' }}
      >
        <InfiniteMenu items={menuItems} scale={1} />
      </motion.div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PROJECT CARD - Editorial Bento Style
───────────────────────────────────────────── */

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className={`relative ${project.aspect} mb-5 bg-[#f0f0eb] overflow-hidden`}>
        <img
          src={project.img}
          alt={project.client}
          className="w-full h-full object-cover transition-all duration-700 grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105"
          style={{ filter: "brightness(0.98) contrast(1.02)" }}
          loading="lazy"
        />
        
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500 pointer-events-none" />
        
        {/* Project number */}
        <div className="absolute bottom-4 left-4">
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/70 bg-black/20 px-2 py-0.5">
            {project.id}
          </span>
        </div>
        
        {/* Hover arrow */}
        <div className={`absolute bottom-4 right-4 transition-all duration-400 transform ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}>
          <div className="w-7 h-7 flex items-center justify-center bg-white/90 backdrop-blur-sm">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.5">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </div>
        </div>
      </div>

      {/* Text Content */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-sm tracking-tight text-gray-900">{project.client}</h3>
            <span className="text-[9px] font-mono tracking-[0.15em] uppercase px-1.5 py-0.5 bg-gray-100 text-gray-500">
              {project.category}
            </span>
          </div>
          <span className="text-[10px] font-mono text-gray-400">{project.year}</span>
        </div>
        
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{project.headline}</p>
        
        <p className="text-[10px] font-mono text-gray-400 line-clamp-1">{project.outcome}</p>
        
        <div className="flex flex-wrap gap-1 pt-1">
          {project.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-[8px] font-mono tracking-wide text-gray-400">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   PROJECTS GRID - Editorial Bento Masonry
───────────────────────────────────────────── */

function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, amount: 0.1 });

  const filteredProjects = projects.filter(p => 
    activeFilter === "All" || p.category.includes(activeFilter)
  );

  return (
    <section className="px-6 lg:px-12 xl:px-20 py-24 bg-[#fafaf8]">
      {/* Editorial Header */}
      <motion.div
        className="max-w-7xl mx-auto mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-px bg-gray-300" />
          <span className="text-xs font-mono tracking-[0.2em] uppercase text-blue-900">Selected Work</span>
          <div className="w-12 h-px bg-gray-300" />
        </div>
        
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-gray-900">Projects we're</h2>
            <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-gray-900">
              <span className="text-blue-400 font-medium">proud of.</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md font-mono">
            A curated selection of work that pushed boundaries and delivered real results.
          </p>
        </div>
      </motion.div>

      {/* Minimal Filter Bar */}
      <motion.div
        className="max-w-7xl mx-auto mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex flex-wrap gap-1 border-b border-gray-200 pb-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="px-4 py-2 text-xs font-mono tracking-wide transition-all duration-300"
              style={{
                color: activeFilter === f ? "#1a1a1a" : "#999",
                borderBottom: activeFilter === f ? "1.5px solid #1a1a1a" : "1.5px solid transparent",
                marginBottom: "-4px",
              }}
              onMouseEnter={(e) => {
                if (activeFilter !== f) e.currentTarget.style.color = "#1a1a1a";
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== f) e.currentTarget.style.color = "#999";
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Fixed Structured Grid - 3 columns */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          ref={gridRef}
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* View All Link */}
      <motion.div
        className="max-w-7xl mx-auto text-center mt-16 pt-8 border-t border-gray-200"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <button className="inline-flex items-center gap-2 text-sm font-mono tracking-wide text-gray-400 hover:text-gray-900 transition-colors">
          View all projects
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </button>
      </motion.div>
    </section>
  );
}
/* ─────────────────────────────────────────────
   MARQUEE SECTION - Netflix Style Continuous Scroll
───────────────────────────────────────────── */

function MarqueeSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const words = ["Branding", "·", "Web Design", "·", "Development", "·", "Mobile", "·", "SEO", "·", "Performance", "·"];

  const marqueeVariants = {
    hidden: { x: -200, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const scrollVariants = {
    animate: {
      x: ["0%", "-50%"],
      transition: {
        duration: 30,
        ease: "linear",
        repeat: Infinity,
      },
    },
  };

  return (
    <motion.section
      ref={ref}
      className="py-14 overflow-hidden border-y"
      style={{ background: "#f7f8fc", borderColor: "rgba(15,22,35,0.06)" }}
      variants={marqueeVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <motion.div
        className="flex items-center gap-10 whitespace-nowrap"
        variants={scrollVariants}
        animate="animate"
        style={{ width: "max-content" }}
      >
        {[...words, ...words].map((w, i) => (
          <motion.span
            key={i}
            className="font-display font-black"
            style={{
              fontSize: "clamp(1.2rem,2.5vw,2rem)",
              color: w === "·" ? "rgba(59,130,246,0.4)" : "rgba(15,22,35,0.15)",
              letterSpacing: "-0.02em",
            }}
            whileHover={w !== "·" ? { scale: 1.1, color: "rgba(59,130,246,0.5)" } : {}}
          >
            {w}
          </motion.span>
        ))}
      </motion.div>
    </motion.section>
  );
}

/* ─────────────────────────────────────────────
   TESTIMONIALS SECTION - Editorial Cards
───────────────────────────────────────────── */

function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="px-6 lg:px-12 xl:px-20 py-24 bg-[#fafaf8] border-t border-gray-100"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gray-300" />
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-blue-900">Testimonials</span>
            <div className="w-12 h-px bg-gray-300" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-gray-900">
            What clients <span className="text-blue-400 font-medium">say.</span>
          </h2>
        </motion.div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="p-8 bg-white border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-8 h-px bg-gray-300 mb-6" />
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                "{t.quote}"
              </p>
              <div>
                <p className="text-sm font-medium text-gray-800">{t.name}</p>
                <p className="text-xs text-gray-400 font-mono">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// /* ─────────────────────────────────────────────
//    WORK CTA - Editorial Style
// ───────────────────────────────────────────── */

// function WorkCTA() {
//   const ref = useRef<HTMLDivElement>(null);
//   const isInView = useInView(ref, { once: true, amount: 0.3 });

//   return (
//     <section
//       ref={ref}
//       className="px-6 lg:px-12 xl:px-20 py-32 bg-[#1a1a1a] relative overflow-hidden"
//     >
//       <div className="max-w-7xl mx-auto relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
//           transition={{ duration: 0.6 }}
//         >
//           {/* Editorial Header */}
//           <div className="flex items-center gap-3 mb-8">
//             <div className="w-12 h-px bg-gray-600" />
//             <span className="text-xs font-mono tracking-[0.2em] uppercase text-gray-500">Get in touch</span>
//             <div className="w-12 h-px bg-gray-600" />
//           </div>
          
//           {/* Heading */}
//           <h2 className="text-4xl lg:text-6xl font-light tracking-tight text-white mb-4">
//             Let's make something
//           </h2>
//           <h2 className="text-4xl lg:text-6xl font-light tracking-tight text-white mb-8">
//             <span className="font-medium">great together.</span>
//           </h2>
          
//           {/* Description */}
//           <p className="text-gray-400 text-sm max-w-md mb-10 font-mono">
//             We take on a limited number of new projects each quarter. Tell us about yours.
//           </p>
          
//           {/* Buttons */}
//           <div className="flex flex-wrap gap-4">
//             <motion.button
//               className="px-8 py-3 bg-white text-[#1a1a1a] text-sm font-mono tracking-wide"
//               style={{ borderRadius: "2px" }}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//             >
//               Start a conversation
//             </motion.button>
//             <motion.button
//               className="px-8 py-3 border border-gray-700 text-gray-400 text-sm font-mono tracking-wide hover:border-gray-500 hover:text-gray-300 transition-colors"
//               style={{ borderRadius: "2px" }}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//             >
//               View case studies
//             </motion.button>
//           </div>
//         </motion.div>
//       </div>
      
//       {/* Subtle background accent */}
//       <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ background: "radial-gradient(circle at 30% 50%, #fff, transparent 70%)" }} />
//     </section>
//   );
// }
/* ─────────────────────────────────────────────
   MAIN PAGE EXPORT
───────────────────────────────────────────── */

export default function WorkPage() {
  return (
    <div className="min-h-screen">
      <WorkHero />
      <ProjectsGrid />
      <MarqueeSection />
      <TestimonialsSection />
      <Footer/>
    </div>
  );
}