"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin,  Twitter, Linkedin, Instagram } from "lucide-react";

const footerVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function Footer() {
  const footerSections = [
    {
      title: "Quick Links",
      links: [
        { label: "Home", href: "/" },
        { label: "Courses", href: "/courses" },
        { label: "Dashboard", href: "/dashboard" },
        { label: "About", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Help Center", href: "#" },
        { label: "Documentation", href: "#" },
        { label: "Blog", href: "#" },
        { label: "FAQ", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Cookie Policy", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    // { icon: Facebook, href: "#", label: "Facebook" },
    // { icon: Twitter, href: "#", label: "Twitter" },
    // { icon: Linkedin, href: "#", label: "LinkedIn" },
    // { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <motion.footer
      variants={footerVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12 sm:py-16 mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12"
        >
          {/* Brand Section */}
          <motion.div variants={staggerItem} className="space-y-4">
            <h3 className="text-2xl font-bold bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              College LMS
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering students and educators with modern learning management
              technology.
            </p>
            <div className="space-y-2 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-indigo-400" />
                <span>Education City, USA</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-indigo-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-indigo-400" />
                <span>info@collegelms.edu</span>
              </div>
            </div>
          </motion.div>

          {/* Footer Sections */}
          {footerSections.map((section, idx) => (
            <motion.div key={idx} variants={staggerItem} className="space-y-4">
              <h4 className="font-semibold text-white text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="text-slate-400 text-sm transition-all duration-200 hover:text-indigo-400 hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="border-t border-slate-700 mb-8" />

        {/* Bottom Section */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <motion.p
            variants={staggerItem}
            className="text-slate-400 text-sm text-center sm:text-left"
          >
            &copy; 2024 College LMS. All rights reserved.
          </motion.p>

          {/* Social Links */}
          <motion.div
            variants={staggerItem}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                aria-label={social.label}
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-slate-700 hover:bg-indigo-600 text-white flex items-center justify-center transition-colors duration-200"
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
