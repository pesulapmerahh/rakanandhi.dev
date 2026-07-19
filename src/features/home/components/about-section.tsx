"use client";

import * as React from "react";
import { motion, useInView } from "motion/react";
import { MapPin } from "lucide-react";

const skillGroups = [
  {
    label: "Vibe Coding & Web",
    accent: "bg-electric-blue text-black",
    tags: [
      "React / Next.js",
      "Tailwind CSS",
      "UI/UX Design",
      "TypeScript",
      "Vibe Coding",
      "AI-Assisted Dev",
    ],
  },
  {
    label: "Photo & Video",
    accent: "bg-neon text-black",
    tags: [
      "Photography",
      "Videography",
      "Photo Editing",
      "Video Editing",
      "CapCut",
      "Lightroom Mobile",
    ],
  },
];

export function AboutSection() {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="scroll-mt-24 py-24 border-b-[3px] border-border bg-secondary/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-stripes pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cross-grid pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          className="mb-16 flex flex-col md:flex-row items-start md:items-end gap-4 justify-between"
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading text-5xl md:text-6xl font-black">
            ABOUT <span className="text-outline">ME</span>
          </h2>
          <div className="flex items-center gap-2 border-[3px] border-border brutal-shadow px-4 py-2 bg-card">
            <MapPin className="h-5 w-5 text-hot-pink" />
            <span className="font-bold">Kediri, Jawa Timur - Open to Remote</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* bio card */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="absolute -top-3 -left-3 w-full h-full bg-neon border-[3px] border-black z-0" />
            <div className="relative z-10 bg-card border-[3px] border-border p-8">
              <h3 className="font-heading text-2xl font-black mb-2 border-b-[3px] border-border pb-3 inline-block">
                Siapa Saya?
              </h3>
              <p className="font-bold text-lg leading-relaxed mt-6 mb-4">
                Saya adalah pelajar yang menekuni{" "}
                <span className="bg-neon text-black px-1.5 font-black">fotografi, videografi</span>, serta{" "}
                <span className="bg-electric-blue text-black px-1.5 font-black">pengembangan web</span>.
              </p>
              <p className="font-bold text-lg leading-relaxed mb-4">
                Berbasis di Kediri, Jawa Timur, Indonesia, saya membangun portfolio digital, UI/UX, dan visual storytelling dengan gaya neo-brutal yang tegas, kontras, dan mudah diingat.
              </p>
              <p className="font-bold text-lg leading-relaxed">
                Saya percaya bahwa{" "}
                <span className="border-b-[3px] border-hot-pink font-black">detail, performa, dan konsistensi</span>{" "}
                adalah fondasi dari setiap proyek yang berkualitas.
              </p>
            </div>
          </motion.div>

          {/* skill tags */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-heading text-2xl font-black bg-black text-white dark:bg-white dark:text-black px-4 py-2 w-fit brutal-shadow">
              SKILL AREAS
            </h3>

            <div className="space-y-5">
              {skillGroups.map((group, gi) => (
                <motion.div
                  key={group.label}
                  className="border-[3px] border-border bg-card p-5 brutal-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + gi * 0.15 }}
                >
                  <span
                    className={`inline-block ${group.accent} border-[2px] border-border px-3 py-1 font-black text-xs uppercase tracking-widest mb-4 brutal-shadow-sm`}
                  >
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {group.tags.map((tag, ti) => (
                      <motion.span
                        key={tag}
                        className="border-[2px] border-border bg-background px-3 py-1.5 text-xs font-black uppercase tracking-wide hover:bg-neon hover:text-black transition-colors cursor-default"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 0.4 + gi * 0.15 + ti * 0.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
