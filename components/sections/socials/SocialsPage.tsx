"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { 
  Mail, ArrowRight, Linkedin, Instagram, Facebook, MessageCircle, 
  Copy, Check, Share2, QrCode, Sparkles, Send, User, MessageSquare
} from "lucide-react";
import { Footer } from "../Footer";

// Social links data - only 4 main platforms
const socialLinks = [
  {
    platform: "LinkedIn",
    handle: "@devdigit",
    url: "https://linkedin.com/company/devdigit",
    icon: Linkedin,
    color: "#0A66C2",
    gradient: "linear-gradient(135deg, #0A66C2, #0A66C2)",
    description: "Professional network & industry insights",
    tagline: "Connect with our team",
  },
  {
    platform: "Instagram",
    handle: "@devdigit.studio",
    url: "https://www.instagram.com/ddsolutionss?igsh=Z3p2MnZ4NHZoaWh2",
    icon: Instagram,
    color: "#E4405F",
    gradient: "linear-gradient(135deg, #833AB4, #E4405F, #F56040)",
    description: "Daily design inspiration & behind the scenes",
    tagline: "Visual stories",
  },
  {
    platform: "Facebook",
    handle: "devdigit",
    url: "https://www.facebook.com/61579683376624/posts/122102241794989445/",
    icon: Facebook,
    color: "#1877F2",
    gradient: "linear-gradient(135deg, #1877F2, #1877F2)",
    description: "Community updates & discussions",
    tagline: "Join our community",
  },
  {
    platform: "WhatsApp",
    handle: "+91 7007397715",
    url: "https://wa.me/917007397715",
    icon: MessageCircle,
    color: "#25D366",
    gradient: "linear-gradient(135deg, #25D366, #25D366)",
    description: "Instant messaging & support",
    tagline: "Text us anytime",
  },
];

export default function SocialsPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    if (!titleRef.current) return;
    const words = titleRef.current.querySelectorAll(".word");
    gsap.fromTo(
      words,
      { y: 100, opacity: 0, skewY: 8 },
      { y: 0, opacity: 1, skewY: 0, stagger: 0.09, duration: 1.1, ease: "expo.out", delay: 0.3 }
    );
  }, []);

  const copyToClipboard = (text: string, platform: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHandle(platform);
    setTimeout(() => setCopiedHandle(null), 2000);
  };

  const shareProfile = async (platform: string, url: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Connect with DevDigit on ${platform}`,
          text: `Follow us on ${platform} for amazing content!`,
          url: url,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      copyToClipboard(url, `${platform}-share`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  // Floating particles
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 10 + 5,
    delay: Math.random() * 5,
  }));

  return (
    <>
      <section ref={sectionRef} className="relative min-h-screen flex flex-col overflow-hidden bg-[#fafaf8]">
        {/* Animated Background Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: particle.size,
                height: particle.size,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
          <motion.div
            className="absolute w-[600px] h-[600px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(79,143,255,0.06) 0%, transparent 60%)", top: "-150px", right: "-150px" }}
            animate={{ scale: [1, 1.1, 1], x: [0, -20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-[400px] h-[400px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 60%)", bottom: "10%", left: "-80px" }}
            animate={{ scale: [1, 1.15, 1], y: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </motion.div>

        {/* Hero content */}
        <motion.div
          className="relative z-10 flex-1 flex flex-col justify-center px-6 lg:px-20 pt-20 pb-10"
          style={{ y: textY, opacity }}
        >
          <motion.div 
            className="mb-6" 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-3">
              <motion.div 
                className="w-12 h-px bg-gradient-to-r from-blue-500 to-transparent"
                initial={{ width: 0 }}
                animate={{ width: 48 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              />
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-gray-500">Connect With Us</span>
              <motion.div 
                className="w-12 h-px bg-gradient-to-l from-blue-500 to-transparent"
                initial={{ width: 0 }}
                animate={{ width: 48 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              />
            </div>
          </motion.div>

          <h1
            ref={titleRef}
            className="font-display font-black leading-[0.95] mb-6 overflow-hidden"
            style={{ fontSize: "clamp(2.8rem,8vw,6.5rem)" }}
          >
            {["Find us", "everywhere.", "Connect."].map((word, wi) => (
              <div key={wi} className="block overflow-hidden">
                <span
                  className="word inline-block opacity-0"
                  style={
                    wi === 1
                      ? {
                          background: "linear-gradient(135deg, #4f8fff, #00d4ff)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }
                      : wi === 2
                      ? {
                          background: "linear-gradient(135deg, #a855f7, #f472b6)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }
                      : { color: "#1a1a1a" }
                  }
                >
                  {word}
                </span>
              </div>
            ))}
          </h1>

          <motion.p
            className="text-base text-gray-500 max-w-lg mb-12 leading-relaxed font-mono"
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
          >
            Follow, connect, and engage with us across all platforms. 
            <span className="font-semibold text-gray-700"> Join 100K+ followers worldwide.</span>
          </motion.p>

          {/* Animated floating email pill */}
          <motion.a
            href="mailto:hello@devdigit.io"
            className="inline-flex items-center gap-2 px-6 py-3 w-fit"
            style={{
              background: "linear-gradient(135deg, #1a1a1a, #2a2a2a)",
              color: "#ffffff",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            whileHover={{ scale: 1.02, gap: 12 }}
          >
            <Mail size={16} />
            <span className="text-sm font-mono tracking-wide">hello@devdigit.io</span>
            <ArrowRight size={14} />
          </motion.a>
        </motion.div>
      </section>

      {/* Unique Social Cards - Rotating/Dynamic Layout */}
      <section className="px-6 lg:px-12 xl:px-20 py-24 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-px bg-gray-300" />
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-gray-400">Follow Us</span>
              <div className="w-12 h-px bg-gray-300" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-light tracking-tight text-gray-900">
              Choose your <span className="font-medium">platform.</span>
            </h2>
          </div>

          {/* Unique staggered card layout */}
          <div className="relative">
            {socialLinks.map((social, i) => (
              <motion.div
                key={social.platform}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50, rotateY: i % 2 === 0 ? -15 : 15 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.7, delay: i * 0.15, type: "spring", stiffness: 100 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative mb-8 ${i % 2 === 0 ? "lg:mr-20" : "lg:ml-20"}`}
                onMouseEnter={() => setHoveredCard(social.platform)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div 
                  className="relative p-8 rounded-sm overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, white, ${social.color}02)`,
                    border: `1px solid ${social.color}20`,
                  }}
                >
                  {/* Animated gradient border */}
                  <motion.div
                    className="absolute inset-0 opacity-0 pointer-events-none"
                    style={{ background: social.gradient }}
                    animate={{ opacity: hoveredCard === social.platform ? 0.05 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex items-center gap-6">
                      <motion.div
                        className="w-16 h-16 rounded-sm flex items-center justify-center"
                        style={{ background: `${social.color}15` }}
                        animate={{ 
                          rotate: hoveredCard === social.platform ? 360 : 0,
                          scale: hoveredCard === social.platform ? 1.1 : 1
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <social.icon size={32} style={{ color: social.color }} />
                      </motion.div>
                      
                      <div>
                        <motion.h3 
                          className="text-2xl font-medium tracking-tight text-gray-900"
                          animate={{ color: hoveredCard === social.platform ? social.color : "#1a1a1a" }}
                        >
                          {social.platform}
                        </motion.h3>
                        <p className="text-sm text-gray-400 font-mono mt-1">{social.tagline}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Handle with copy */}
                      <div className="flex items-center gap-2 px-3 py-2 bg-gray-50">
                        <code className="text-sm font-mono text-gray-700">{social.handle}</code>
                        <motion.button
                          onClick={() => copyToClipboard(social.handle, social.platform)}
                          className="text-gray-400 hover:text-gray-700 transition-colors"
                          whileTap={{ scale: 0.9 }}
                        >
                          {copiedHandle === social.platform ? <Check size={14} /> : <Copy size={14} />}
                        </motion.button>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-2">
                        <motion.a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 transition-all"
                          style={{ background: social.color, color: "white" }}
                          whileHover={{ scale: 1.05, rotate: -5 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ArrowRight size={16} />
                        </motion.a>
                        <motion.button
                          onClick={() => shareProfile(social.platform, social.url)}
                          className="p-2 border border-gray-200 text-gray-500 hover:text-gray-700 transition-colors"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Share2 size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {/* Description that slides in */}
                  <AnimatePresence>
                    {hoveredCard === social.platform && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-6 pt-4 border-t border-gray-100"
                      >
                        <p className="text-sm text-gray-500 font-mono">{social.description}</p>
                        <div className="flex gap-2 mt-3">
                          <span className="text-[10px] font-mono text-gray-400">✓ Follow for updates</span>
                          <span className="text-[10px] font-mono text-gray-400">✓ Join community</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Decorative element */}
                <motion.div
                  className="absolute -z-10 w-full h-full top-3 left-3"
                  style={{ border: `1px solid ${social.color}20` }}
                  animate={{ 
                    top: hoveredCard === social.platform ? 6 : 12,
                    left: hoveredCard === social.platform ? 6 : 12,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact Form Section */}
      <section className="px-6 lg:px-12 xl:px-20 py-24 bg-[#fafaf8] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl" />
          <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-purple-500/5 blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-px bg-gray-300" />
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-gray-400">Get in Touch</span>
              <div className="w-12 h-px bg-gray-300" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-light tracking-tight text-gray-900">
              Send us a <span className="font-medium">message.</span>
            </h2>
            <p className="text-gray-400 text-sm mt-2 font-mono">We reply within 2 hours — guaranteed.</p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative group">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 focus:border-gray-400 outline-none transition-all text-sm"
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="relative group">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 focus:border-gray-400 outline-none transition-all text-sm"
                  placeholder="hello@example.com"
                  required
                />
              </div>
            </div>
            <div className="relative group">
              <MessageSquare size={16} className="absolute left-4 top-4 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
              <textarea 
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 focus:border-gray-400 outline-none transition-all text-sm resize-none"
                placeholder="Tell us about your project..."
                required
              />
            </div>
            
            <motion.button
              type="submit"
              className="relative w-full py-4 text-sm font-mono tracking-wide overflow-hidden group"
              style={{
                background: "linear-gradient(135deg, #1a1a1a, #2a2a2a)",
                color: "#ffffff",
              }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {formSent ? (
                  <>✓ Message Sent! We'll reply soon.</>
                ) : (
                  <>
                    Send Message
                    <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
              <motion.div
                className="absolute inset-0 bg-white/10"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4 }}
              />
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-center"
          >
            <p className="text-[10px] font-mono text-gray-400">
              By sending, you agree to our privacy policy. We never share your data.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section with animation */}
      <section className="px-6 lg:px-12 xl:px-20 py-20 bg-white border-t border-gray-100">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-gray-300" />
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-gray-400">Newsletter</span>
              <div className="w-8 h-px bg-gray-300" />
            </div>
            <h3 className="text-xl font-light tracking-tight text-gray-900 mb-2">
              Weekly insights, <span className="font-medium">no spam.</span>
            </h3>
            <p className="text-xs text-gray-400 mb-6 font-mono">Join 15,000+ subscribers</p>
            
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 bg-white border border-gray-200 focus:border-gray-400 outline-none text-sm font-mono transition-all"
              />
              <motion.button
                className="px-6 py-3 text-sm font-mono border border-gray-300 hover:border-gray-600 transition-colors"
                whileHover={{ scale: 1.02, x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}