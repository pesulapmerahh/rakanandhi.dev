"use client";

import * as React from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { Award, Code2, Trophy } from "lucide-react";
import { experiences } from "@/components/data";
import type { Experience } from "@/types";

const typeMeta = {
  experience: {
    label: "Experience",
    accent: "bg-electric-blue text-black",
    icon: Code2,
  },
  competition: {
    label: "Competition",
    accent: "bg-hot-pink text-white",
    icon: Trophy,
  },
  award: {
    label: "Achievement",
    accent: "bg-neon text-black",
    icon: Award,
  },
} satisfies Record<Experience["type"], { label: string; accent: string; icon: React.ComponentType<{ className?: string }> }>;

export function ExperienceSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const headerRef = React.useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" ref={containerRef} className="scroll-mt-24 py-32 border-b-[3px] border-border bg-secondary/30 relative overflow-hidden">
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] border-[10px] border-electric-blue/20 rotate-45 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-checker pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
        <motion.div
          ref={headerRef}
          className="mb-24 text-center flex flex-col items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block bg-background border-[3px] border-border brutal-shadow-lg px-8 py-6 rotate-[-1deg] relative">
            <div className="absolute -top-5 -right-8 torn-label bg-hot-pink text-white border-[3px] border-border px-4 py-2 font-black uppercase text-xs tracking-widest">
              2024-2026
            </div>
            <h2 className="font-heading text-5xl md:text-7xl font-black">
              WORK
            </h2>
            <div className="font-heading text-3xl md:text-4xl font-black text-muted-foreground mt-2">
              EXPERIENCE
            </div>
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[23px] md:left-[39px] top-0 bottom-0 w-[5px] bg-border opacity-20" />
          <motion.div
            className="absolute left-[23px] md:left-[39px] top-0 bottom-0 w-[5px] bg-neon origin-top"
            style={{ scaleY: lineScaleY }}
          />

          <div className="space-y-16 relative">
            {experiences.map((exp, idx) => (
              <ExperienceItem key={exp.id} exp={exp} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ exp, index }: { exp: Experience; index: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const meta = typeMeta[exp.type];
  const Icon = meta.icon;
  const rotate = index % 2 === 0 ? 3 : -3;

  return (
    <motion.div
      ref={ref}
      className="relative pl-16 md:pl-24"
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.15 }}
    >
      <motion.div
        className={`absolute left-0 top-0 w-12 h-12 md:w-20 md:h-20 border-[4px] border-border ${meta.accent} brutal-shadow z-20 flex items-center justify-center`}
        initial={{ scale: 0, rotate: -45 }}
        animate={isInView ? { scale: 1, rotate } : {}}
        transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
      >
        <Icon className="h-6 w-6 md:h-9 md:w-9" />
      </motion.div>

      <div className="bg-card border-[3px] border-border p-8 md:p-10 brutal-shadow-lg brutal-shadow-hover relative group transition-transform duration-300">
        <div className="absolute top-0 right-0 w-24 h-24 bg-stripes opacity-30 pointer-events-none" />

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="inline-block bg-background border-[2px] border-border px-3 py-1 font-bold text-xs uppercase tracking-widest brutal-shadow-sm">
            {exp.period}
          </span>
          <span className={`inline-block ${meta.accent} border-[2px] border-border px-3 py-1 font-black text-xs uppercase tracking-widest brutal-shadow-sm`}>
            {meta.label}
          </span>
        </div>

        <h3 className="font-heading text-3xl md:text-4xl font-black mb-3 group-hover:text-neon transition-colors">
          {exp.role}
        </h3>
        <h4 className="font-heading text-lg md:text-xl font-bold text-muted-foreground mb-6 uppercase tracking-wider border-b-[3px] border-border inline-block pb-1">
          {exp.organization}
        </h4>

        <p className="font-bold text-lg leading-relaxed mb-6 max-w-2xl">
          {exp.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {exp.highlights.map((highlight) => (
            <span key={highlight} className="border-[2px] border-border bg-background px-3 py-1 font-bold text-xs uppercase tracking-wide">
              {highlight}
            </span>
          ))}
        </div>

        {exp.link && (
          <a
            href={exp.link}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 font-black uppercase tracking-wider px-6 py-3 border-[3px] border-border ${meta.accent} brutal-shadow brutal-shadow-hover hover:scale-105 transition-transform`}
          >
            Lihat Hasil Karya
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </a>
        )}
      </div>
    </motion.div>
  );
}
