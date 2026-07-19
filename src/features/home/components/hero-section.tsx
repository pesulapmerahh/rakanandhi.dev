"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Camera, Code2, Film, MapPin, Sparkles, FolderGit2, Users, Terminal } from "lucide-react";
import { Button } from "@/components/ui";
import Image from "next/image";

const roles = ["Software Engineer", "UI/UX Designer", "Photographer", "Videographer"];

const floatingShapes = [
  "top-20 left-10 w-20 h-20 border-[4px] border-border bg-neon animate-float hidden sm:block",
  "top-40 right-20 w-14 h-14 border-[4px] border-border bg-hot-pink animate-float-delayed hidden md:block",
  "bottom-32 left-1/4 w-10 h-10 border-[4px] border-border bg-electric-blue animate-float-slow hidden lg:block",
  "bottom-20 right-1/3 w-16 h-16 border-[4px] border-border bg-lime animate-float hidden md:block",
  "top-1/3 left-1/3 w-8 h-8 border-[4px] border-border bg-neon animate-float-delayed hidden xl:block",
];

const stats = [
  { icon: Code2, value: "1+", label: "Tahun Coding", accent: "bg-neon text-black" },
  { icon: Camera, value: "3+", label: "Tahun Fotografi", accent: "bg-hot-pink text-white" },
  { icon: Film, value: "3+", label: "Tahun Videografi", accent: "bg-electric-blue text-black" },
  { icon: Code2, value: "2", label: "Kompetisi & Prestasi 2026", accent: "bg-lime text-black" },
];

export function HeroSection() {
  const [currentRole, setCurrentRole] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center overflow-hidden bg-background border-b-[3px] border-border scroll-mt-20 py-16 lg:py-0">
      <div className="absolute inset-0 bg-halftone pointer-events-none" />
      <div className="absolute top-0 right-0 w-2/5 h-full bg-neon/10 border-l-[4px] border-border hidden lg:block pointer-events-none" />
      <div className="absolute bottom-14 left-0 right-0 h-24 bg-checker pointer-events-none" />

      {floatingShapes.map((className) => (
        <div key={className} className={`absolute rounded-none pointer-events-none ${className}`} />
      ))}

      <div className="absolute top-12 right-32 hidden xl:block">
        <div className="relative w-28 h-28">
          <svg viewBox="0 0 100 100" className="animate-spin-slow w-full h-full">
            <path id="circle-text" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
            <text fontSize="10" fontWeight="700" fontFamily="Space Grotesk">
              <textPath href="#circle-text" letterSpacing="2">
                RAKA NANDHI RIZALDI - KEDIRI -
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 bg-neon border-[3px] border-black brutal-shadow rotate-45" />
          </div>
        </div>
      </div>

      <div className="absolute top-20 right-10 w-64 h-64 bg-neon/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-hot-pink/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-2"
            >
              <div className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-neon border-[2px] border-black"></span>
              </div>
              <span className="font-heading font-black text-sm uppercase tracking-widest bg-black text-white px-2 py-0.5">
                Open to Remote Work
              </span>
            </motion.div>

            <motion.h1
              className="font-heading text-6xl md:text-8xl font-black leading-[0.9]"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="block">RAKA NANDHI</span>
              <span className="block text-outline">RIZALDI</span>
            </motion.h1>

            <motion.div
              className="flex flex-wrap gap-3 my-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="border-[3px] border-border bg-neon text-black px-4 py-1.5 font-heading font-black text-lg brutal-shadow rotate-[-2deg]">
                FRONTEND DEV
              </span>
              <span className="border-[3px] border-border bg-electric-blue text-black px-4 py-1.5 font-heading font-black text-lg brutal-shadow rotate-[1deg]">
                PHOTO / VIDEOGRAPHER
              </span>
            </motion.div>

            <motion.p
              className="text-lg md:text-xl font-bold max-w-xl leading-relaxed mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Saya adalah seorang web developer dan desainer dengan ketertarikan mendalam pada pengembangan produk digital yang cepat, tangguh, dan menarik secara visual.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4 mt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Button size="lg" className="text-lg h-14 px-8 rotate-[1deg]">
                Lihat Karya Saya
              </Button>
              <Button size="lg" variant="outline" className="text-lg h-14 px-8 rotate-[-1deg] bg-background">
                Hubungi Saya
              </Button>
            </motion.div>

            <motion.div
              className="flex items-center gap-6 mt-8 pt-6 border-t-[3px] border-border"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-hot-pink" />
                <span className="font-bold text-sm uppercase tracking-widest">Kediri, ID</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-electric-blue" />
                <span className="font-bold text-sm uppercase tracking-widest">Available</span>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-6 md:gap-8">
            {/* Avatar */}
            <motion.div
              className="relative aspect-square w-full max-w-sm mx-auto border-[4px] border-border bg-neon brutal-shadow overflow-visible group"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="absolute inset-0 bg-halftone opacity-20 pointer-events-none" />
              <Image src="/images/profile-pfp.png" alt="Raka Nandhi Rizaldi" fill className="object-cover" />
              <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-hot-pink border-[4px] border-border brutal-shadow flex items-center justify-center animate-spin-slow group-hover:scale-110 transition-transform">
                <span className="font-heading font-black text-3xl text-white">*</span>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center justify-center border-[3px] border-border bg-card brutal-shadow p-3 text-center"
                >
                  <stat.icon className="h-5 w-5 mb-1.5" />
                  <div className="font-heading text-2xl font-black">{stat.value}</div>
                  <div className="text-[9px] uppercase font-bold tracking-wide leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 max-w-[100vw] border-t-[3px] border-border bg-neon text-black overflow-hidden py-2">
        <div className="flex animate-marquee whitespace-nowrap gap-0">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="font-heading font-black text-sm uppercase tracking-widest px-4 flex gap-8">
              <span>SOFTWARE ENGINEER</span>
              <span>*</span>
              <span>UI/UX DESIGNER</span>
              <span>*</span>
              <span>PHOTOGRAPHER</span>
              <span>*</span>
              <span>VIDEOGRAPHER</span>
              <span>*</span>
              <span>KEDIRI, JAWA TIMUR</span>
              <span>*</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
