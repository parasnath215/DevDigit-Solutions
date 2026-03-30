"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { PageShell } from "@/components/layout/PageShell";
import ShuffleHero from "./ShuffleHero";
import CardSwap, { Card } from './CardSwap'
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import InfiniteMenu from "../work/InfiniteMenu";
import { Footer } from "../Footer";
/* ─────────────────────────────────────────────
   DATA - 20 SERVICES
───────────────────────────────────────────── */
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


const servicesData = [
  {
    id: "web-design-ux",
    title: "Web Design & UX",
    what: "Your site currently bleeds leads at every friction point. We eliminate them.",
    improvements: [
      "Conversion rate lifted by eliminating confusing navigation and unclear CTAs",
      "Bounce rate drops because visitors instantly understand your value proposition",
      "Time-on-site increases through purposeful interaction design and clear user flows",
      "Mobile experience stops being an afterthought and starts closing deals",
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    what: "Slow, unreliable code costs you rankings, revenue, and reputation.",
    improvements: [
      "Page speed improves from seconds to sub-second — directly lifting SEO and conversion",
      "Uptime goes from 99% to 99.99% with proper infrastructure and monitoring",
      "Developer handoff friction disappears because everything is documented and tested",
      "Scaling traffic no longer triggers emergency calls — architecture handles it",
    ],
  },
  {
    id: "seo",
    title: "Search Engine Optimisation",
    what: "Your competitors are capturing the demand you've already paid to create.",
    improvements: [
      "Organic traffic compounds month over month instead of requiring constant ad spend",
      "Your brand appears where buying decisions start — not just on branded terms",
      "Local and long-tail queries you didn't know existed start sending qualified leads",
      "Technical debt that Google penalises gets resolved systematically",
    ],
  },
  {
    id: "mobile-apps",
    title: "Web & Mobile Apps",
    what: "Manual processes and spreadsheets are silently capping your growth.",
    improvements: [
      "Operational overhead shrinks as repetitive workflows become automated product features",
      "Customer retention improves when users have a tool built around their actual behaviour",
      "Revenue per user increases through features that surface exactly at the right moment",
      "App store presence becomes a discovery channel you currently don't own",
    ],
  },
  {
    id: "social-media",
    title: "Social Media",
    what: "Posting without strategy is just noise that exhausts your team.",
    improvements: [
      "Brand recall improves because content is built on a consistent visual and tonal identity",
      "Engagement rates rise when content is engineered around platform-specific behaviour",
      "Community becomes a retention asset — not just a vanity metric",
      "Conversion from social channels becomes trackable and attributable for the first time",
    ],
  },
  {
    id: "paid-ads",
    title: "Paid Advertising",
    what: "You're likely paying for clicks that will never convert — we stop that.",
    improvements: [
      "Cost per acquisition drops when campaigns are built on clean audience segmentation",
      "Ad creative stops being guesswork through systematic testing and iteration",
      "Budget is reallocated in real time to the campaigns and audiences that perform",
      "ROAS becomes a number you can confidently report upward because attribution is clean",
    ],
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    what: "Growth without measurement is just expensive guessing.",
    improvements: [
      "Revenue attribution becomes accurate — so you know which channels actually produce",
      "Funnel leaks are identified and sealed before they compound into lost quarters",
      "Customer acquisition cost decreases as data informs smarter targeting and creative",
      "Pipeline velocity improves as nurture sequences are personalised to buying stage",
    ],
  },
  {
    id: "email-marketing",
    title: "Email Marketing",
    what: "Your email list is sitting on untapped revenue potential.",
    improvements: [
      "Open rates double through strategic subject lines and send-time optimisation",
      "Click-through rates increase with hyper-personalised content based on user behaviour",
      "Revenue per subscriber grows with automated flows that nurture and convert",
      "List churn decreases as value-driven content replaces promotional noise",
    ],
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    what: "Great content without distribution is just a ghost in the machine.",
    improvements: [
      "Authority compounds as strategic content positions your team as thought leaders",
      "Organic reach expands through repurposing and multi-channel distribution",
      "Lead quality improves when content speaks directly to buyer stage and intent",
      "Sales cycle shortens as educational content pre-answers objections",
    ],
  },
  {
    id: "crm-automation",
    title: "CRM & Automation",
    what: "Manual follow-ups are leaving revenue on the table.",
    improvements: [
      "Lead response time drops from hours to minutes with automated workflows",
      "Deal velocity increases through triggered sequences based on prospect behaviour",
      "Sales team efficiency doubles when admin tasks are fully automated",
      "Data quality improves with automated enrichment and hygiene routines",
    ],
  },
  {
    id: "analytics",
    title: "Analytics & Attribution",
    what: "If you can't measure it, you can't improve it.",
    improvements: [
      "Marketing ROI becomes crystal clear with proper attribution modelling",
      "Budget allocation improves when you know exactly which channels perform",
      "Customer journey insights reveal hidden friction points and opportunities",
      "Reporting shifts from vanity metrics to actionable business intelligence",
    ],
  },
  {
    id: "conversion-optimisation",
    title: "Conversion Rate Optimisation",
    what: "More traffic without conversion is just expensive noise.",
    improvements: [
      "Conversion rates double through systematic A/B testing and user research",
      "Cart abandonment drops with strategic exit intent and recovery sequences",
      "Form completion rates improve by removing friction and building trust signals",
      "Revenue per visitor increases through optimised pricing and upsell flows",
    ],
  },
  {
    id: "brand-strategy",
    title: "Brand Strategy",
    what: "A weak brand means competing on price, not value.",
    improvements: [
      "Premium pricing becomes possible when brand positioning is clear and defensible",
      "Customer loyalty increases as emotional connection replaces transactional relationship",
      "Marketing efficiency improves when every asset speaks with consistent voice",
      "Market differentiation becomes obvious instead of blending into competitors",
    ],
  },
  {
    id: "public-relations",
    title: "Public Relations",
    what: "Earned media builds trust that paid ads can't buy.",
    improvements: [
      "Media coverage expands through strategic storytelling and journalist relationships",
      "Brand authority increases with placements in tier-one publications",
      "Crisis management prepares you for the inevitable challenges",
      "Thought leadership positions your executives as industry voices",
    ],
  },
  {
    id: "influencer-marketing",
    title: "Influencer Marketing",
    what: "Word-of-mouth at scale through trusted voices.",
    improvements: [
      "Brand awareness explodes through authentic creator partnerships",
      "Trust transfers from influencer to brand when partnerships feel genuine",
      "User-generated content becomes a renewable marketing asset",
      "Cost per acquisition often beats traditional channels with proper execution",
    ],
  },
  {
    id: "video-production",
    title: "Video Production",
    what: "Video is the highest-converting content format you're underutilising.",
    improvements: [
      "Engagement rates soar when complex ideas become visual stories",
      "Conversion lifts dramatically with product demos and testimonials",
      "Social reach expands through platform-native video formats",
      "Production costs drop with scalable systems and reusable assets",
    ],
  },
  {
    id: "ecommerce-optimisation",
    title: "Ecommerce Optimisation",
    what: "Your store is leaking revenue at every stage of the funnel.",
    improvements: [
      "Average order value increases with strategic bundling and upsells",
      "Cart recovery rates climb with multi-channel reminder sequences",
      "Product discovery improves with AI-powered recommendations",
      "Checkout abandonment plummets with friction-reducing UX",
    ],
  },
  {
    id: "b2b-lead-gen",
    title: "B2B Lead Generation",
    what: "Selling to businesses requires a different playbook.",
    improvements: [
      "Pipeline quality improves with account-based marketing strategies",
      "Sales cycles shorten with multi-touch, multi-channel nurture sequences",
      "Decision-maker access opens through strategic content and outreach",
      "Deal size grows when you sell to entire buying committees",
    ],
  },
  {
    id: "community-building",
    title: "Community Building",
    what: "A loyal community is the ultimate competitive advantage.",
    improvements: [
      "Customer retention soars when users feel part of something larger",
      "Word-of-mouth referrals multiply through engaged community members",
      "Product feedback loops accelerate with direct user input channels",
      "Support costs decrease as community members help each other",
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    what: "Manual processes are your biggest growth constraint.",
    improvements: [
      "Operational costs drop as AI handles repetitive tasks",
      "Personalisation at scale becomes possible with machine learning",
      "Decision speed increases with AI-powered analytics and insights",
      "Team productivity multiplies when creative work replaces admin work",
    ],
  },
];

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
      className="relative px-0 lg:px-12 xl:px-00 py-0 overflow-hidden bg-[#fafaf8] border-t border-gray-100"
    >
      {/* Editorial Header */}
      <motion.div
        className="max-w-7xl mx-0 mb-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-12 h-px bg-gray-300" />
          <span className="text-xs font-mono tracking-[0.2em] uppercase text-gray-400">
            Capabilities
          </span>
          <div className="w-12 h-px bg-gray-300" />
        </div>
        
        <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-gray-900">
          Our <span className="font-medium">expertise.</span>
        </h2>
        
        <p className="text-gray-400 text-sm max-w-md mx-auto mt-4 font-mono">
          Explore our capabilities across design, development, and strategy.
        </p>
      </motion.div>

      {/* Infinite Menu Container */}
      <motion.div
        className="relative w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="relative" style={{ height: '550px' }}>
          <InfiniteMenu items={menuItems} scale={1} />
        </div>
      </motion.div>

      {/* Decorative bottom line */}
      <motion.div
        className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-100"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
      </motion.div>
    </section>
  );
}


/* ─────────────────────────────────────────────
   HERO SECTION WITH PINTEREST-STYLE MOVING CARDS
───────────────────────────────────────────── */

function ServicesHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const titleWords = ["One "," partner.", "Every", "service."];

  
  // GSAP word animation
  useEffect(() => {
    if (!titleRef.current) return;
    const words = titleRef.current.querySelectorAll(".word");
    gsap.fromTo(
      words,
      { y: 100, opacity: 0, skewY: 8 },
      { y: 0, opacity: 1, skewY: 0, stagger: 0.09, duration: 1.1, ease: "expo.out", delay: 0.3 }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col overflow-hidden bg-[#fafaf8]">
  {/* Parallax background layer */}
  <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
    {/* Large neon orbs */}
    <motion.div
      className="absolute w-[700px] h-[700px] rounded-full"
      style={{
        background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 65%)",
        top: "-150px", left: "-100px",
      }}
      animate={{ scale: [1, 1.15, 1], x: [0, 40, 0] }}
      transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute w-[500px] h-[500px] rounded-full"
      style={{
        background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 65%)",
        top: "30%", right: "-80px",
      }}
      animate={{ scale: [1, 1.2, 1], y: [0, -30, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
    />
    <motion.div
      className="absolute w-[400px] h-[400px] rounded-full"
      style={{
        background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 65%)",
        bottom: "10%", left: "30%",
      }}
      animate={{ scale: [1, 1.25, 1], x: [0, -20, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
    />

    {/* Grid mesh */}
    <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="services-grid" width="70" height="70" patternUnits="userSpaceOnUse">
          <path d="M 70 0 L 0 0 0 70" fill="none" stroke="#1a1a1a" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#services-grid)" />
    </svg>

    {/* Diagonal scan line */}
    <motion.div
      className="absolute left-0 w-full h-px pointer-events-none"
      style={{ background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent)" }}
      animate={{ top: ["-5%", "105%"] }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
    />
  </motion.div>

  {/* Two Column Layout */}
  <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 px-6 lg:px-20 pt-20 pb-16">
    
    {/* LEFT SIDE - Hero Content */}
    <motion.div
      className="flex flex-col justify-center"
      style={{ y: textY, opacity }}
    >
      {/* Main title — split character animation */}
      <h1
        className="font-display font-black leading-none mb-6 overflow-hidden"
        style={{ fontSize: "clamp(2.8rem,5vw,5rem)", perspective: "800px" }}
      >
        {titleWords.map((word, wi) => (
          <div key={wi} className="block overflow-hidden">
            <div className="block">
              {word.split("").map((char, ci) => {
                const isSpecial = wi === 1 || wi === 2;
                return (
                  <motion.span
                    key={ci}
                    className="inline-block"
                    initial={{ y: 80, opacity: 0, rotateX: -60 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    transition={{ delay: 0.3 + (wi * word.length + ci) * 0.02, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      transformOrigin: "top center",
                      ...(wi === 1 ? {
                        background: "linear-gradient(135deg,#4f8fff,#00d4ff)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      } : wi === 2 ? {
                        background: "linear-gradient(135deg,#a855f7,#4f8fff)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      } : {
                        color: "#0f1623",
                      }),
                    }}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </div>
          </div>
        ))}
      </h1>

      {/* Sub headline */}
      <motion.p
        className="text-lg lg:text-xl text-gray-500 max-w-xl mb-10 leading-relaxed"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7 }}
      >
        DevDigit was founded on one belief: the best digital products are born at the intersection of{" "}
        <span className="text-gray-700 font-medium">obsessive craft</span> and{" "}
        <span className="text-gray-700 font-medium">rigorous engineering</span>.
      </motion.p>

      {/* CTA row */}
      <motion.div
        className="flex flex-wrap items-center gap-4 mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.6 }}
      >
        <motion.button
          className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold text-white"
          style={{
            background: "linear-gradient(135deg,#3b82f6,#6366f1)",
            boxShadow: "0 8px 30px rgba(99,102,241,0.4)",
          }}
          whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(99,102,241,0.55)" }}
          whileTap={{ scale: 0.97 }}
        >
          Start a Project
          <motion.div whileHover={{ x: 3 }}><ArrowRight size={15} /></motion.div>
        </motion.button>
        <motion.button
          className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold"
          style={{
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.8)",
            color: "#374151",
            boxShadow: "0 4px 20px rgba(100,120,180,0.12)",
          }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Meet the Team
        </motion.button>
      </motion.div>
    </motion.div>

    {/* RIGHT SIDE - Infinite Menu Section */}
    <div className="flex items-center justify-center">
      <MovingCardsGrid />
    </div>
    
  </div>
</section>
  );
}
/* ─────────────────────────────────────────────
   PINTEREST-STYLE MOVING CARDS
───────────────────────────────────────────── */

function MovingCardsGrid() {
  const services = [
    {
      id: "01",
      title: "Digital Strategy",
      description: "Data-driven roadmaps that align your business goals with user needs. We help you see around corners.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=85&auto=format&fit=crop",
    },
    {
      id: "02",
      title: "Web Development",
      description: "Fast, secure, and scalable platforms built with modern technology. No legacy baggage, no shortcuts.",
      image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&q=85&auto=format&fit=crop",
    },
    {
      id: "03",
      title: "Brand Identity",
      description: "Distinctive visual systems that tell your story and stick in memory. From logos to full guidelines.",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=85&auto=format&fit=crop",
    },
    {
      id: "04",
      title: "Mobile Experience",
      description: "Native and cross-platform apps that feel right at home on every device. Performance by design.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=85&auto=format&fit=crop",
    },
    {
      id: "05",
      title: "Growth Marketing",
      description: "Acquisition strategies that scale. We find what works and pour fuel on the fire.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=85&auto=format&fit=crop",
    },
  ];

  return (
    <section className="px-6 lg:px-12 xl:px-20  bg-transparent">
      <div className="max-w-7xl mx-auto ">
        
        
      </div>

      <div className="max-w-7xl mx-auto">
        <CardSwap
          cardDistance={60}
          verticalDistance={70}
          delay={5000}
          pauseOnHover
        >
          {services.map((service) => (
            <Card key={service.id}>
              <div className="relative h-full flex flex-col bg-[#111115] border border-gray-800">
                {/* Image Container */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover grayscale-[30%] transition-all duration-700 hover:grayscale-0 hover:scale-105"
                    style={{ filter: "brightness(0.85) contrast(1.05)" }}
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-60" />
                  
                  {/* Number overlay */}
                  <div className="absolute bottom-3 left-3">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-blue-400 bg-blue-500/10 px-2 py-0.5">
                      {service.id}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col p-6">
                  <h3 className="text-xl font-medium tracking-tight text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  
                  {/* Learn more link */}
                  <div className="mt-auto pt-2">
                    <span className="inline-flex items-center gap-2 text-xs font-mono tracking-wide text-gray-500 hover:text-blue-400 transition-colors cursor-pointer group">
                      Learn more
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="group-hover:translate-x-1 transition-transform">
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </CardSwap>
      </div>
    </section>
  );
}
function ServiceCard({ 
  service, 
  isHovered, 
  onHover, 
  onLeave,
  index 
}: { 
  service: typeof servicesData[0];
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  index: number;
}) {
  return (
    <motion.div
      className="relative rounded-2xl p-4 backdrop-blur-lg bg-white/40 border border-white/60 shadow-lg cursor-pointer"
      style={{
        backdropFilter: "blur(12px)",
        boxShadow: isHovered ? "0 20px 40px -12px rgba(0,0,0,0.2)" : "0 8px 20px -8px rgba(0,0,0,0.1)",
      }}
      onHoverStart={onHover}
      onHoverEnd={onLeave}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.2 },
        backgroundColor: "rgba(255,255,255,0.7)"
      }}
    >
      {/* Card content */}
      <div className="space-y-2">
        <h3 className="font-bold text-slate-900 text-sm leading-tight">
          {service.title}
        </h3>
        
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {service.what}
              </p>
              <div className="mt-2 pt-2 border-t border-indigo-200">
                <p className="text-[10px] font-semibold text-indigo-600 mb-1">
                  What improves:
                </p>
                <ul className="space-y-1">
                  {service.improvements.slice(0, 2).map((imp, i) => (
                    <li key={i} className="text-[10px] text-slate-500 leading-relaxed">
                      • {imp.substring(0, 60)}...
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Gradient accent line */}
        <motion.div 
          className="h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-300"
          initial={{ width: 0 }}
          animate={{ width: isHovered ? "100%" : "30%" }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   ALL SERVICES GRID - VISIBLE TOGETHER
───────────────────────────────────────────── */

function AllServicesGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openService, setOpenService] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = servicesData.filter(service =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.what.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.improvements.some(imp => imp.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <section ref={ref} className="px-6 lg:px-12 xl:px-20 py-24 bg-[#fafaf8]">
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gray-300" />
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-gray-400">
              All Services
            </span>
            <div className="w-12 h-px bg-gray-300" />
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-gray-900">
                What we actually
              </h2>
              <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-gray-900">
                <span className="font-medium">improve.</span>
              </h2>
            </div>
            <p className="text-gray-400 text-sm max-w-md font-mono">
              Click any service to see exactly what moves in your business when we work on it.
            </p>
          </div>
        </motion.div>

        {/* Editorial Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-12"
        >
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-200 font-mono text-sm focus:outline-none focus:border-gray-400 transition-colors"
              style={{ borderRadius: "2px" }}
            />
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </motion.div>

        {/* Services Grid - Editorial Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.05,
              },
            },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {filteredServices.map((service, index) => (
            <ServiceGridItem
              key={service.id}
              service={service}
              isOpen={openService === service.id}
              onToggle={() => setOpenService(openService === service.id ? null : service.id)}
              index={index}
            />
          ))}
        </motion.div>

        {filteredServices.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-400 font-mono text-sm py-12"
          >
            No services match your search.
          </motion.p>
        )}
      </div>
    </section>
  );
}

function ServiceGridItem({ 
  service, 
  isOpen, 
  onToggle, 
  index 
}: { 
  service: typeof servicesData[0];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { 
          opacity: 1, 
          y: 0, 
          transition: { 
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94],
          } 
        },
      }}
      className="bg-white"
    >
      <button
        onClick={onToggle}
        className="w-full text-left p-6 focus:outline-none group"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {/* Service number */}
            <span className="text-[10px] font-mono tracking-[0.2em] text-gray-300 group-hover:text-gray-400 transition-colors">
              {(index + 1).toString().padStart(2, '0')}
            </span>
            <h3 className="font-medium text-lg tracking-tight text-gray-900 mt-2 group-hover:text-gray-600 transition-colors">
              {service.title}
            </h3>
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex-shrink-0 w-6 h-6 flex items-center justify-center"
          >
            <svg 
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
              className="text-gray-400 group-hover:text-gray-600 transition-colors"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
        
        <p className="text-gray-400 text-sm leading-relaxed mt-2 font-mono">
          {service.what}
        </p>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-gray-100">
              <h4 className="text-[10px] font-mono tracking-[0.2em] uppercase text-gray-400 mb-4">
                What improves:
              </h4>
              <ul className="space-y-3">
                {service.improvements.map((improvement, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
                    className="flex gap-3 text-sm"
                  >
                    <span className="text-gray-300 mt-1">→</span>
                    <span className="flex-1 text-gray-500">{improvement}</span>
                  </motion.li>
                ))}
              </ul>
              
              <motion.button
                className="mt-6 text-xs font-mono tracking-wide text-gray-400 hover:text-gray-900 transition-colors inline-flex items-center gap-2"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Talk to us
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
function ProcessStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activePhase, setActivePhase] = useState<number | null>(null);

  const phases = [
    { n: "01", label: "Discovery", description: "Understand your business, goals, and challenges before writing a single line of code.", icon: "🔍" },
    { n: "02", label: "Strategy", description: "Build the roadmap that compounds — no fluff, just what moves the needle.", icon: "📐" },
    { n: "03", label: "Design", description: "Create experiences that convert. Every pixel has a purpose.", icon: "🎨" },
    { n: "04", label: "Build", description: "Develop with quality and scalability. Clean code, clear documentation.", icon: "⚙️" },
    { n: "05", label: "Launch", description: "Go to market with precision. No surprises, just results.", icon: "🚀" },
    { n: "06", label: "Grow", description: "Optimize, scale, and compound results. The work never really ends.", icon: "📈" },
  ];

  return (
    <section ref={ref} className="px-6 lg:px-12 xl:px-20 py-24 bg-[#fafaf8] border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gray-300" />
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-gray-400">
              Our Process
            </span>
            <div className="w-12 h-px bg-gray-300" />
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-gray-900">
            How it <span className="font-medium">all works.</span>
          </h2>
          
          <p className="text-gray-400 text-sm max-w-md mx-auto mt-4 font-mono">
            Every engagement follows our 6-phase system — refined across 120+ projects
          </p>
        </motion.div>

        {/* Horizontal Scroll Timeline */}
        <div className="relative overflow-x-auto pb-8 scrollbar-hide">
          <div className="flex gap-0 min-w-max">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.n}
                className="relative w-72 lg:w-80"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                onMouseEnter={() => setActivePhase(i)}
                onMouseLeave={() => setActivePhase(null)}
              >
                {/* Connecting line */}
                {i < phases.length - 1 && (
                  <div className="absolute top-8 -right-4 w-8 h-px bg-gray-200 hidden lg:block" />
                )}
                
                <div className="p-6 border-l-2 border-gray-200 hover:border-gray-400 transition-colors">
                  {/* Phase Number */}
                  <div className="mb-4">
                    <span className="font-mono text-xs tracking-[0.2em] text-gray-300">
                      {phase.n}
                    </span>
                  </div>
                  
                  {/* Phase Label */}
                  <h3 className="font-medium text-xl tracking-tight text-gray-900 mb-3">
                    {phase.label}
                  </h3>
                  
                  {/* Phase Description */}
                  <motion.p 
                    className="text-gray-400 text-sm leading-relaxed"
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: activePhase === i ? 1 : 0.6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {phase.description}
                  </motion.p>
                  
                  {/* Animated indicator */}
                  <motion.div 
                    className="w-0 h-px bg-gray-400 mt-4"
                    initial={{ width: 0 }}
                    animate={{ width: activePhase === i ? 32 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress Dots */}
        <motion.div 
          className="flex justify-center gap-2 mt-8 lg:hidden"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6 }}
        >
          {phases.map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-gray-300"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
/* ─────────────────────────────────────────────
   CTA SECTION
───────────────────────────────────────────── */

/* ─────────────────────────────────────────────
   PAGE EXPORT
───────────────────────────────────────────── */

export default function ServicesPage() {
  return (
    <PageShell>
      <ServicesHero />
      <InfiniteMenuSection />
      <AllServicesGrid />
      <ProcessStrip />
      <Footer/>
    </PageShell>
  );
}

