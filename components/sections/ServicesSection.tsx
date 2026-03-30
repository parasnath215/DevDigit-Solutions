"use client";

import { motion } from "framer-motion";
import GridMotion from "./GridMotion";

const items = [
  // Image URLs (15 images)
  "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&q=80",
  
  "Web Development",
  
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
  
  "Mobile App Development",
  
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
  
  "Digital Marketing",
  
  "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&q=80",
  
  "SEO Optimization",
  
  "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&q=80",
  
  "UI/UX Design",
  
  "https://images.unsplash.com/photo-1522252234503-e356532cafd5?w=600&q=80",
  
  "E-commerce Solutions",
  
  "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80",
  
  "Social Media Management",
  
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  
  "Performance Marketing",
  
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
  
  "Branding & Identity",
  
  "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80",
  
  "Analytics & Insights",
  
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
  
  "Cloud Computing",
  
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
  
  "AI & Machine Learning",
  
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80",
  
  "Cybersecurity",
  
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
  
  "Explore All Services",
];
export function ServicesSection() {
  return (
    <section className="relative py-16 px-4 lg:px-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading Section */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] tracking-[0.3em] uppercase font-semibold mb-5 text-gray-400"
          >
            What We Offer
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display font-black leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              color: "#0f1623",
              letterSpacing: "-0.03em",
            }}
          >
            
            Our{" "}
            <span style={{ WebkitTextStroke: "1.5px #7202FC", color: "transparent" }}>
              Services
            </span>
          </motion.h2>
        </div>

        <GridMotion items={items} />

        <br />

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <motion.button
            className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/services'}
          >
            
            Explore All Services →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}