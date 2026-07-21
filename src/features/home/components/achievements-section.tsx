"use client";

import * as React from "react";
import { motion, useInView } from "motion/react";
import { Trophy, Award, Camera, Code2, BookOpen } from "lucide-react";
import { achievements } from "@/components/data";
import type { Achievement } from "@/types";

const iconMap: Record<Achievement["iconName"], React.ComponentType<{ className?: string }>> = {
  trophy: Trophy,
  code2: Code2,
  camera: Camera,
  award: Award,
  "book-open": BookOpen,
};

export function AchievementsSection() {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="achievements"
      className="scroll-mt-24 py-20 border-b-[3px] border-border bg-background relative overflow-hidden"
    >
      {/* decorative */}
      <div className="absolute inset-0 bg-checker pointer-events-none opacity-30" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-neon/10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        {/* heading */}
        <motion.div
          ref={ref}
          className="mb-12 flex flex-col md:flex-row items-start md:items-end gap-4 justify-between"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading text-5xl md:text-6xl font-black">
            PRESTASI &amp;{" "}
            <span className="text-outline">ACHIEVEMENTS</span>
          </h2>
          <span className="border-[3px] border-border brutal-shadow px-4 py-2 bg-neon text-black font-black text-xs uppercase tracking-widest">
            2023 – 2026
          </span>
        </motion.div>

        {/* cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.iconName];
            return (
              <motion.div
                key={item.id}
                className="relative group"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              >
                {/* offset shadow */}
                <div
                  className="absolute -top-2 -left-2 w-full h-full border-[3px] border-black bg-neon z-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                  style={{ rotate: item.rotate }}
                />
                <div className="relative z-10 bg-card border-[3px] border-border p-6 flex flex-col gap-4 h-full brutal-shadow-hover transition-transform duration-300">
                  {/* icon + period */}
                  <div className="flex items-start justify-between">
                    <div
                      className={`w-12 h-12 flex items-center justify-center border-[3px] border-border ${item.accent} brutal-shadow`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-black text-xs border-[2px] border-border px-2 py-1 bg-background uppercase tracking-widest">
                      {item.period}
                    </span>
                  </div>

                  {/* title */}
                  <div>
                    <h3 className="font-heading text-xl font-black leading-tight mb-1 group-hover:text-neon transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-bold text-sm text-muted-foreground leading-snug">
                      {item.org}
                    </p>
                  </div>

                  {/* tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border-[2px] border-border bg-background px-2 py-0.5 text-xs font-black uppercase tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
