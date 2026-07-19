"use client";

import * as React from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { motion } from "motion/react";

const socialLinks = [
  {
    icon: FaInstagram,
    href: "https://instagram.com/rzl.r4ka",
    label: "@rzl.r4ka",
    color: "hover:bg-[#E1306C]",
  },
  {
    icon: FaGithub,
    href: "https://github.com/pesulapmerahh",
    label: "GitHub",
    color: "hover:bg-gray-800 dark:hover:bg-gray-200 dark:hover:text-black",
  },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/raka-nandhi-rizaldi-751b36412/",
    label: "LinkedIn",
    color: "hover:bg-[#0077B5]",
  },
];

export function FloatingSocialBar() {
  return (
    <motion.div
      className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 hidden lg:flex"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.5 }}
    >
      {/* Vertical line */}
      <div className="w-[3px] h-12 bg-border mx-auto" />

      {socialLinks.map(({ icon: Icon, href, label, color }) => (
        <motion.a
          key={href}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className={`w-12 h-12 border-[3px] border-border bg-background brutal-shadow flex items-center justify-center text-foreground transition-all duration-200 brutal-shadow-hover ${color} hover:text-white`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Icon className="w-5 h-5" />
        </motion.a>
      ))}

      <div className="w-[3px] h-12 bg-border mx-auto" />
    </motion.div>
  );
}
