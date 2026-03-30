"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Home, Briefcase, Layers, BarChart3, Mail, Share2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const navItems = [
  { icon: Home,      label: "Home",     href: "/" },
  { icon: Briefcase, label: "Work",     href: "/work" },
  { icon: Layers,    label: "Services", href: "/services" },
  //{ icon: BarChart3, label: "Results",  href: "/#results" },
  { icon: Mail,      label: "Contact",  href: "/contact" },
  { icon: Share2,    label: "Social",   href: "/socials" },
];

interface SideNavProps {
  isOpen: boolean;
  onToggle: () => void;
}

function NavItem({
  icon: Icon, label, href, active, isOpen, index,
}: {
  icon: React.ElementType; label: string; href: string;
  active: boolean; isOpen: boolean; index: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={href}>
      <motion.div
        className={clsx(
          "relative flex items-center gap-3 rounded-xl px-3 py-3 w-full cursor-pointer",
          active ? "text-white" : "text-gray-500 hover:text-gray-700"
        )}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.05 * index, type: "spring", stiffness: 300, damping: 25 }}
      >
        {active && (
          <motion.div
            layoutId="active-sidenav"
            className="absolute inset-0 rounded-xl"
            style={{
              background: "linear-gradient(135deg,#3b82f6,#6366f1)",
              boxShadow: "0 4px 20px rgba(99,102,241,0.45),0 0 30px rgba(79,143,255,0.2)",
            }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
        <AnimatePresence>
          {hovered && !active && (
            <motion.div
              className="absolute inset-0 rounded-xl"
              style={{ background: "rgba(255,255,255,0.5)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.7)" }}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
            />
          )}
        </AnimatePresence>
        <motion.div
          className="relative z-10 flex-shrink-0"
          whileHover={{ rotate: [0, -12, 12, 0], transition: { duration: 0.45 } }}
        >
          <Icon size={18} />
        </motion.div>
        <AnimatePresence>
          {isOpen && (
            <motion.span
              className="relative z-10 text-sm font-medium whitespace-nowrap overflow-hidden"
              initial={{ opacity: 0, x: -14, width: 0 }} animate={{ opacity: 1, x: 0, width: "auto" }} exit={{ opacity: 0, x: -14, width: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {!isOpen && hovered && (
            <motion.div
              className="absolute left-full ml-3 px-2.5 py-1.5 rounded-lg text-xs text-white whitespace-nowrap z-50 pointer-events-none"
              style={{ background: "rgba(15,22,35,0.85)", backdropFilter: "blur(10px)", border: "1px solid rgba(79,143,255,0.35)", boxShadow: "0 0 15px rgba(79,143,255,0.2)" }}
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
            >
              {label}
              <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </Link>
  );
}

export function SideNav({ isOpen, onToggle }: SideNavProps) {
  const pathname = usePathname();
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed inset-0 bg-black/15 backdrop-blur-sm z-20 lg:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onToggle} />
        )}
      </AnimatePresence>
      <motion.aside
        className="relative z-30 flex flex-col h-full py-4 px-2"
        style={{ background: "rgba(255,255,255,0.55)", backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)", borderRight: "1px solid rgba(255,255,255,0.8)", boxShadow: "4px 0 30px rgba(100,120,180,0.1)" }}
        animate={{ width: isOpen ? 200 : 64 }}
        transition={{ type: "spring", stiffness: 400, damping: 35 }}
      >
        <motion.div className="mb-6 px-1 flex items-center gap-3 overflow-hidden" animate={{ justifyContent: isOpen ? "flex-start" : "center" }}>
          <motion.div
            className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-bold text-sm cursor-pointer"
            style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)", boxShadow: "0 4px 15px rgba(99,102,241,0.45)" }}
            onClick={onToggle} whileHover={{ scale: 1.1, rotate: 8 }} whileTap={{ scale: 0.93 }}
          >D</motion.div>
          <AnimatePresence>
            {isOpen && (
              <motion.span className="font-display font-bold text-gray-800 text-sm whitespace-nowrap overflow-hidden"
                initial={{ opacity: 0, width: 0, x: -10 }} animate={{ opacity: 1, width: "auto", x: 0 }} exit={{ opacity: 0, width: 0, x: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}>DevDigit</motion.span>
            )}
          </AnimatePresence>
        </motion.div>
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item, i) => (
            <NavItem key={item.label} icon={item.icon} label={item.label} href={item.href}
              active={item.href === "/" ? pathname === "/" : item.href.startsWith("/#") ? false : pathname.startsWith(item.href)}
              isOpen={isOpen} index={i} />
          ))}
        </nav>
        <div className="my-3 mx-2 border-t border-white/60" />
        <motion.button
          className="mx-auto flex items-center justify-center w-8 h-8 rounded-lg glass-card text-gray-400 hover:text-gray-600"
          onClick={onToggle} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
        >
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 25 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
          </motion.div>
        </motion.button>
      </motion.aside>
    </>
  );
}
