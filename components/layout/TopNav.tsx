"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const navLinks = [
  { label: "About",        href: "/about" },
  //{ label: "Process",      href: "/process" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonial" },
  { label: "Contact Us", href: "/contact" },
  //{ label: "Pricing",      href: "/#pricing" },
  //{ label: "Blog",         href: "/#blog" },
];

export function TopNav() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <motion.header
      className="flex items-center justify-between px-6 py-3 flex-shrink-0"
      style={{
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(30px)",
        WebkitBackdropFilter: "blur(30px)",
        borderBottom: "1px solid rgba(255,255,255,0.8)",
        boxShadow: "0 4px 20px rgba(100,120,180,0.08)",
      }}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.1 }}
    >
      {/* Logo */}
    <motion.div
  className="flex items-center gap-3"
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5 }}
>
  <motion.div
    className="w-7 h-7 rounded-lg overflow-hidden flex items-center justify-center"
    whileHover={{ scale: 1.1, rotate: 5 }}
  >
    <img 
      src="/logodev.PNG" 
      alt="DevDigit Logo" 
      className="w-full h-full object-cover"
    />
  </motion.div>
  <div>
    <span className="font-display font-bold text-gray-800 text-sm leading-none">DEVDIGIT</span>
    <p className="text-[9px] text-gray-400 tracking-widest uppercase">Solutions</p>
  </div>
</motion.div>
      {/* Nav Links */}
      <nav className="hidden md:flex items-center gap-1">
        {navLinks.map((link, i) => {
          const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href) && !link.href.includes("#"));
          return (
            <Link key={link.label} href={link.href}>
              <motion.div
                className="relative px-4 py-2 rounded-lg cursor-pointer"
                onHoverStart={() => setHovered(link.label)}
                onHoverEnd={() => setHovered(null)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                whileHover={{ y: -1 }}
              >
                {(isActive || hovered === link.label) && (
                  <motion.div
                    layoutId="topnav-bg"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: isActive ? "rgba(59,130,246,0.1)" : "rgba(255,255,255,0.6)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative text-sm font-medium" style={{ color: isActive ? "#3b82f6" : "#6b7280" }}>
                  {link.label}
                </span>
                {isActive && (
                  <motion.div
                    className="absolute bottom-1 left-1/2 w-1 h-1 rounded-full bg-blue-500"
                    style={{ x: "-50%" }}
                    layoutId="topnav-dot"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* CTA */}
      <motion.div 
  className="flex items-center gap-3"
  initial={{ opacity: 0, x: 20 }} 
  animate={{ opacity: 1, x: 0 }} 
  transition={{ delay: 0.3 }}
>
  <motion.a
    href="/contact"
    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white no-underline"
    style={{
      background: "linear-gradient(135deg,#3b82f6,#6366f1)",
      boxShadow: "0 4px 15px rgba(99,102,241,0.35)",
      cursor: "pointer",
    }}
    whileHover={{ scale: 1.05, y: -1, boxShadow: "0 8px 25px rgba(99,102,241,0.5)" }}
    whileTap={{ scale: 0.97 }}
  >
    Start Project
    <motion.div whileHover={{ x: 3 }} transition={{ type: "spring", stiffness: 400 }}>
      <ArrowRight size={14} />
    </motion.div>
  </motion.a>
      </motion.div>
    </motion.header>
  );
}
