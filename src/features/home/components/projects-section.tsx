"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/components/data";
import type { Project } from "@/types";
import { Button } from "@/components/ui";

export function ProjectsSection() {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="scroll-mt-24 py-24 border-b-[3px] border-border bg-secondary/20 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-stripes pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <motion.div
          ref={ref}
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading text-5xl md:text-6xl font-black">
            FEATURED <span className="bg-neon text-black px-3 border-[3px] border-black brutal-shadow inline-block rotate-1">PROJECTS</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group border-[3px] border-border brutal-shadow-lg bg-card overflow-hidden"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -4 }}
            >
              <div className={`flex flex-col ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
                {/* Image */}
                <div className="w-full lg:w-1/2 relative min-h-[280px] lg:min-h-full border-b-[3px] lg:border-b-0 border-border overflow-hidden bg-muted/30 flex items-center justify-center p-2">
                  {index % 2 === 0 ? (
                    <div className="lg:border-r-[3px] border-border w-full h-full absolute inset-0 pointer-events-none z-10" />
                  ) : (
                    <div className="lg:border-l-[3px] border-border w-full h-full absolute inset-0 pointer-events-none z-10" />
                  )}
                  <Image
                    src={project.imagePath}
                    alt={project.title}
                    fill
                    className="object-contain p-2 transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Overlay number */}
                  <div className="absolute top-4 left-4 bg-neon text-black border-[3px] border-black brutal-shadow font-heading font-black text-5xl px-4 py-1 leading-none">
                    0{index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 flex flex-col p-8 md:p-10">
                  <span className="font-bold text-xs uppercase tracking-widest text-muted-foreground bg-secondary border-[2px] border-border px-2 py-1 w-fit mb-4">
                    {project.role}
                  </span>
                  <h3 className="font-heading text-3xl md:text-4xl font-black leading-tight mb-5">
                    {project.title}
                  </h3>
                  <p className="font-bold leading-relaxed mb-6 text-muted-foreground flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8 pt-4 border-t-[3px] border-border">
                    {project.techStack.map((tech, ti) => (
                      <span
                        key={tech}
                        className={`border-[2px] border-border px-3 py-1 font-bold text-xs ${ti === 0 ? "bg-neon text-black" : ti === 1 ? "bg-electric-blue text-black" : "bg-card text-foreground"}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.liveUrl && (
                      <Button asChild variant="accent" className="brutal-shadow-hover flex-1 font-black">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          Live Site <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button asChild variant="outline" className="brutal-shadow-hover flex-1 font-black">
                        <a href={project.githubUrl} target="_blank" rel="noreferrer">
                          GitHub <FaGithub className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
