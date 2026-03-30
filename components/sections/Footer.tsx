// components/layout/Footer.tsx

"use client";

import { motion } from "framer-motion";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    "Platform": [
      { name: "Features", href: "#" },
      { name: "Pricing", href: "#" },
      { name: "Documentation", href: "#" },
    ],
    "Company": [
      { name: "About", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Contact", href: "#" },
    ],
    "Resources": [
      { name: "Blog", href: "#" },
      { name: "Community", href: "#" },
      { name: "Support", href: "#" },
    ],
  };

  const socialLinks = [
    { name: "Twitter", icon: "🐦" },
    { name: "GitHub", icon: "🐙" },
    { name: "LinkedIn", icon: "🔗" },
  ];

  return (
    <footer className="relative mt-8 border-t border-gray-800 bg-gray-900/95">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand section */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">DV</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Dev Digit Solutions
                </h2>
                <p className="text-xs text-blue-400">Digital Innovation Hub</p>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Crafting innovative digital solutions that transform ideas into reality. 
              Empowering businesses with cutting-edge technology and creative excellence.
            </p>
          </div>
          
          {/* Links sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="col-span-1">
              <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-blue-400 text-sm transition-colors inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Divider */}
        <div className="h-px bg-gray-800 my-8" />
        
        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            © {currentYear} Dev Digit Solutions. All rights reserved.
          </p>
          
          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href="#"
                className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all duration-200"
              >
                <span className="text-sm">{social.icon}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}