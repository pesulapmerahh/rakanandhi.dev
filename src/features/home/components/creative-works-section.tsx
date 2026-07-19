"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { ExternalLink, ImageOff } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { creativeWorks } from "@/components/data";
import type { CreativeWork } from "@/types";

const categories = ["All", "Cinematic", "Event", "Portrait", "Landscape"];

const accentByCategory: Record<string, string> = {
  Cinematic: "bg-hot-pink text-white",
  Event: "bg-electric-blue text-black",
  Portrait: "bg-lime text-black",
  Landscape: "bg-neon text-black",
};

export function CreativeWorksSection() {
  const [activeCategory, setActiveCategory] = React.useState("All");
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const filteredWorks = activeCategory === "All"
    ? creativeWorks
    : creativeWorks.filter((work) => work.category === activeCategory);

  return (
    <section id="creative" className="scroll-mt-24 py-24 border-b-[3px] border-border bg-background relative overflow-hidden">
      <div className="absolute top-24 left-0 w-full overflow-hidden opacity-5 pointer-events-none select-none flex whitespace-nowrap">
        <span className="font-heading font-black text-[18vw] leading-none">VISUAL STORYTELLING / CREATIVE ARCHIVE /</span>
      </div>
      <div className="absolute right-0 top-0 h-full w-24 bg-checker pointer-events-none hidden lg:block" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 mb-14 items-end">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="w-16 h-[3px] bg-foreground" />
              <span className="font-bold uppercase tracking-widest text-muted-foreground">Portfolio Visual</span>
            </div>
            <h2 className="font-heading text-5xl md:text-7xl font-black leading-[0.9]">
              CREATIVE <br />
              <span className="text-outline">WORKS</span>
            </h2>
            <p className="mt-6 font-bold text-lg max-w-xl text-muted-foreground">
              Koleksi karya fotografi, videografi, dan eksperimen visual dari Raka Nandhi Rizaldi di Kediri, Jawa Timur — merekam momen, emosi, dan identitas visual.
            </p>
          </motion.div>

          <motion.div
            className="border-[3px] border-border bg-card p-5 brutal-shadow-lg"
            initial={{ opacity: 0, rotate: 2, y: 24 }}
            animate={isInView ? { opacity: 1, rotate: -1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="font-heading text-3xl font-black leading-none mb-4">VISUAL FEEDS</div>
            <div className="flex flex-col gap-3">
              <a href="https://instagram.com/rzl.r4ka" target="_blank" rel="noreferrer"
                 className="group flex items-center justify-between gap-3 font-heading font-black text-lg px-4 py-3 border-[3px] border-border bg-neon text-black brutal-shadow-hover">
                <span className="flex items-center gap-3"><FaInstagram className="h-6 w-6" /> @rzl.r4ka</span>
                <ExternalLink className="h-5 w-5" />
              </a>
              <a href="https://instagram.com/evictus.entertainment" target="_blank" rel="noreferrer"
                 className="group flex items-center justify-between gap-3 font-heading font-black text-lg px-4 py-3 border-[3px] border-border bg-background brutal-shadow-hover">
                <span className="flex items-center gap-3"><FaInstagram className="h-6 w-6" /> @evictus.ent</span>
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="flex flex-wrap gap-3 mb-6 relative z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 font-bold text-sm uppercase tracking-wider border-[3px] border-border transition-all ${
                activeCategory === cat
                  ? "bg-foreground text-background brutal-shadow-sm translate-y-[-2px] translate-x-[-2px]"
                  : "bg-background hover:bg-secondary"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* AI Disclaimer */}
        <motion.div
          className="mb-8 flex items-start gap-3 border-[3px] border-border bg-card p-4 brutal-shadow-sm relative z-20"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <span className="shrink-0 mt-0.5 bg-electric-blue text-black border-[2px] border-black px-2 py-0.5 font-black text-xs uppercase tracking-widest brutal-shadow-sm">
            INFO
          </span>
          <p className="font-bold text-sm text-muted-foreground leading-relaxed">
            <span className="text-foreground font-black">Gambar di bawah ini adalah visual placeholder dekoratif</span> semata.{" "}
            Karya foto &amp; video asli dari Raka Nandhi Rizaldi dapat dilihat langsung di{" "}
            <a
              href="https://instagram.com/rzl.r4ka"
              target="_blank"
              rel="noreferrer"
              className="font-black text-foreground underline decoration-[2px] underline-offset-2 hover:text-neon transition-colors"
            >
              @rzl.r4ka
            </a>{" "}
            dan{" "}
            <a
              href="https://instagram.com/evictus.entertainment"
              target="_blank"
              rel="noreferrer"
              className="font-black text-foreground underline decoration-[2px] underline-offset-2 hover:text-hot-pink transition-colors"
            >
              @evictus.entertainment
            </a>
            .
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-6 xl:grid-cols-12 gap-6 auto-rows-[260px] relative z-10">
          {filteredWorks.map((work, idx) => (
            <CreativeWorkCard key={work.id} work={work} index={idx} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CreativeWorkCard({ work, index, isInView }: { work: CreativeWork; index: number; isInView: boolean }) {
  const [hasImageError, setHasImageError] = React.useState(false);
  const isFeature = work.featured || index % 5 === 0;
  const spanClass = isFeature
    ? "md:col-span-6 xl:col-span-6 row-span-2"
    : index % 4 === 1
      ? "md:col-span-3 xl:col-span-3 row-span-2"
      : "md:col-span-3 xl:col-span-3 row-span-1";
  const accent = accentByCategory[work.category] || "bg-neon text-black";

  return (
    <motion.article
      className={`group relative ${spanClass} border-[3px] border-border brutal-shadow overflow-hidden bg-card min-h-[260px]`}
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.08 * (index % 8) }}
      layout
    >
      {!hasImageError ? (
        <Image
          src={work.imageUrl}
          alt={work.alt}
          fill
          unoptimized
          className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:grayscale-[20%]"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          onError={() => setHasImageError(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between bg-background p-5">
          <div className="absolute inset-0 bg-cross-grid" />
          <div className="relative z-10 flex items-center justify-between">
            <span className={`${accent} border-[3px] border-border px-3 py-1 font-black text-xs uppercase brutal-shadow-sm`}>
              {work.category}
            </span>
            <ImageOff className="h-8 w-8 opacity-30" />
          </div>
          <div className="relative z-10">
            <div className="font-heading text-4xl font-black leading-none text-brutal-offset">{work.title}</div>
            <p className="mt-4 font-bold text-sm text-muted-foreground bg-background/85 border-[2px] border-border p-2">
              {work.year} · {work.format} · {work.source}
            </p>
          </div>
        </div>
      )}

      <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
        <span className={`${accent} font-bold text-xs uppercase tracking-widest px-3 py-1 border-[2px] border-black brutal-shadow-sm block`}>
          {work.category}
        </span>
        <span className="bg-background text-foreground font-bold text-xs uppercase tracking-widest px-3 py-1 border-[2px] border-border brutal-shadow-sm block">
          {work.format}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-20 border-t-[3px] border-border bg-background/95 p-4 md:translate-y-[calc(100%-72px)] md:group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-heading font-black text-2xl leading-none">{work.title}</h3>
            <p className="mt-2 font-bold text-xs uppercase tracking-widest text-muted-foreground">
              {work.source} / {work.year}
            </p>
          </div>
          <a
            href={work.linkUrl}
            target="_blank"
            rel="noreferrer"
            className={`${accent} shrink-0 border-[3px] border-border p-3 brutal-shadow-hover`}
            aria-label={`View ${work.title} on Instagram`}
          >
            <FaInstagram className="h-5 w-5" />
          </a>
        </div>
        <p className="mt-4 font-bold text-sm text-muted-foreground">
          Karya {work.category.toLowerCase()} untuk memperkuat identitas visual portfolio dan arsip kreatif.
        </p>
      </div>
    </motion.article>
  );
}
