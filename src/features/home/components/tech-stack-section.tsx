"use client";

import * as React from "react";
import { motion, useInView } from "motion/react";
import { Camera, Film, Aperture, Smartphone, Monitor } from "lucide-react";

// Custom Instagram SVG since lucide-react removed brand icons
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const techStack = [
  { name: "React", color: "bg-electric-blue text-black", rotate: "-2deg" },
  { name: "Next.js", color: "bg-card text-foreground", rotate: "1deg" },
  { name: "Tailwind CSS", color: "bg-neon text-black", rotate: "-1deg" },
  { name: "Shadcn/UI", color: "bg-card text-foreground", rotate: "2deg" },
  { name: "TypeScript", color: "bg-hot-pink text-white", rotate: "-3deg" },
  { name: "Google Antigravity Codex", color: "bg-lime text-black", rotate: "1.5deg" },
  { name: "Claude Code", color: "bg-card text-foreground", rotate: "-2deg" },
];

interface Gear {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  desc: string;
  category: string;
  accent: string;
}

const gear: Gear[] = [
  { icon: Camera, name: "Nikon D3200", desc: "+ Kit Lens 18-55mm", category: "Camera", accent: "bg-neon text-black" },
  { icon: Smartphone, name: "Poco X6 Pro 5G", desc: "Mobile Photography", category: "Mobile", accent: "bg-electric-blue text-black" },
  { icon: Film, name: "CapCut", desc: "Video Editing Primary", category: "Software", accent: "bg-hot-pink text-white" },
  { icon: Monitor, name: "DaVinci Resolve", desc: "Learning / Advanced Edit", category: "Software", accent: "bg-lime text-black" },
  { icon: Aperture, name: "Lightroom Mobile", desc: "Photo Editing", category: "Software", accent: "bg-card text-foreground" },
];

// Instagram posts from @rzl.r4ka and @evictus.entertainment
const instagramPosts = [
  { url: "https://www.instagram.com/p/DQP8i9fk-dZ/", account: "@rzl.r4ka" },
  { url: "https://www.instagram.com/p/DNt1Y8y5Gaf/", account: "@rzl.r4ka" },
  { url: "https://www.instagram.com/p/DOBDo3Oko1c/", account: "@rzl.r4ka" },
  { url: "https://www.instagram.com/p/DL_2c1hBiPH/", account: "@rzl.r4ka" },
  { url: "https://www.instagram.com/p/DKtg_LwyXef/", account: "@rzl.r4ka" },
  { url: "https://www.instagram.com/p/DJRf2BGSiwd/", account: "@rzl.r4ka" },
  { url: "https://www.instagram.com/p/DIOVFXBzkmB/", account: "@evictus.entertainment" },
  { url: "https://www.instagram.com/p/DGQXqYyTm8I/", account: "@evictus.entertainment" },
  { url: "https://www.instagram.com/p/DFT4p2jTKym/", account: "@evictus.entertainment" },
  { url: "https://www.instagram.com/p/DDBgCPMTecz/", account: "@evictus.entertainment" },
  { url: "https://www.instagram.com/p/DAxKM0OvVIA/", account: "@evictus.entertainment" },
  { url: "https://www.instagram.com/p/C-SHPxPpkEo/", account: "@evictus.entertainment" },
];

function InstagramEmbed({ url, account, index }: { url: string; account: string; index: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isLoaded, setIsLoaded] = React.useState(false);
  const postId = url.match(/\/(p|reel)\/([A-Za-z0-9_-]+)/)?.[2] ?? "";

  // Mark as loaded after script has had time to process
  React.useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => setIsLoaded(true), 2500);
    return () => clearTimeout(timer);
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      className="relative group flex-shrink-0 w-72"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.07 }}
    >
      {/* neo-brutal offset shadow */}
      <div className="absolute -top-2 -left-2 w-full h-full bg-neon border-[3px] border-black z-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
      <div className="relative z-10 border-[3px] border-border bg-card overflow-hidden">
        {/* account badge */}
        <div className="flex items-center gap-2 px-3 py-2 border-b-[3px] border-border bg-background">
          <InstagramIcon className="w-4 h-4 text-hot-pink flex-shrink-0" />
          <span className="font-black text-xs uppercase tracking-widest truncate">{account}</span>
        </div>

        {/* skeleton shown while loading */}
        {!isLoaded && (
          <div className="w-full bg-secondary/30 animate-pulse flex flex-col gap-3 p-4" style={{ minHeight: "400px" }}>
            <div className="w-full bg-muted rounded-none" style={{ height: "260px" }} />
            <div className="h-3 bg-muted w-3/4" />
            <div className="h-3 bg-muted w-1/2" />
            <div className="h-3 bg-muted w-2/3" />
            <div className="h-8 bg-muted/50 w-full mt-auto border-[2px] border-border" />
          </div>
        )}

        {/* embed container */}
        <div
          className="ig-embed-wrapper"
          data-post-id={postId}
          data-post-url={url}
          style={{ minHeight: isLoaded ? "400px" : "0px", display: isLoaded ? "block" : "none" }}
        >
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={`${url}?utm_source=ig_embed&utm_campaign=loading`}
            data-instgrm-version="14"
            style={{
              background: "#FFF",
              border: 0,
              margin: 0,
              padding: 0,
              width: "100%",
              minWidth: "280px",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}


function InstagramEmbedLoader() {
  React.useEffect(() => {
    // Load Instagram embed script once
    if (document.getElementById("instagram-embed-script")) {
      // If already loaded, re-process embeds
      if (typeof window !== "undefined" && (window as unknown as Record<string, unknown>).instgrm) {
        (
          (window as unknown as Record<string, unknown>).instgrm as {
            Embeds: { process: () => void };
          }
        ).Embeds.process();
      }
      return;
    }
    const script = document.createElement("script");
    script.id = "instagram-embed-script";
    script.src = "//www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);
  return null;
}

export function TechStackSection() {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const igRef = React.useRef<HTMLDivElement>(null);
  const isIgInView = useInView(igRef, { once: true, margin: "-80px" });

  return (
    <section id="tech-stack" className="scroll-mt-24 py-24 border-b-[3px] border-border bg-background relative overflow-hidden">
      <InstagramEmbedLoader />
      <div className="absolute inset-0 bg-halftone pointer-events-none" />
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border-[6px] border-neon/30 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Tech Stack */}
        <div ref={ref} className="mb-20">
          <motion.h2
            className="font-heading text-5xl md:text-6xl font-black mb-12"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="bg-neon text-black px-4 py-1 border-[3px] border-black brutal-shadow inline-block rotate-[-1deg]">TECH</span>{" "}
            <span className="text-outline">STACK</span>
          </motion.h2>

          <div className="flex flex-wrap gap-4 md:gap-6">
            {techStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                className={`${tech.color} border-[3px] border-border px-6 py-4 font-heading font-black text-lg brutal-shadow brutal-shadow-hover cursor-default select-none`}
                style={{ rotate: tech.rotate }}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                whileHover={{ rotate: "0deg", scale: 1.05 }}
              >
                {tech.name}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Gear / Equipment */}
        <div className="mb-20">
          <motion.div
            className="flex items-center gap-4 mb-10"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="font-heading text-5xl md:text-6xl font-black">
              GEAR &amp; <span className="text-outline">TOOLS</span>
            </h2>
            <Camera className="w-12 h-12 text-hot-pink" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {gear.map((item, i) => (
              <motion.div
                key={item.name}
                className="border-[3px] border-border bg-card brutal-shadow brutal-shadow-hover p-6 flex flex-col gap-3"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
              >
                <div className={`w-12 h-12 flex items-center justify-center border-[3px] border-border ${item.accent} brutal-shadow`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">{item.category}</div>
                  <div className="font-heading font-black text-lg">{item.name}</div>
                  <div className="font-bold text-sm text-muted-foreground mt-1">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Instagram Photo & Video Gallery */}
        <div ref={igRef}>
          <motion.div
            className="flex flex-col md:flex-row items-start md:items-end gap-4 justify-between mb-10"
            initial={{ opacity: 0, y: 40 }}
            animate={isIgInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h2 className="font-heading text-5xl md:text-6xl font-black">
                PHOTO &amp;{" "}
                <span className="bg-hot-pink text-white px-3 py-1 border-[3px] border-black brutal-shadow inline-block">VIDEO</span>
              </h2>
              <p className="font-bold text-muted-foreground mt-3">
                Karya nyata dari{" "}
                <a href="https://www.instagram.com/rzl.r4ka/" target="_blank" rel="noreferrer" className="font-black text-foreground hover:text-neon transition-colors underline decoration-[3px] underline-offset-4">
                  @rzl.r4ka
                </a>{" "}
                &amp;{" "}
                <a href="https://www.instagram.com/evictus.entertainment/" target="_blank" rel="noreferrer" className="font-black text-foreground hover:text-hot-pink transition-colors underline decoration-[3px] underline-offset-4">
                  @evictus.entertainment
                </a>
              </p>
            </div>
            <div className="flex items-center gap-2 border-[3px] border-border brutal-shadow px-4 py-2 bg-card">
              <InstagramIcon className="h-5 w-5 text-hot-pink" />
              <span className="font-black text-sm uppercase tracking-widest">Instagram</span>
            </div>
          </motion.div>

          {/* horizontal scroll container */}
          <div className="overflow-x-auto pb-6 -mx-4 px-4">
            <div className="flex gap-6" style={{ width: "max-content" }}>
              {instagramPosts.map((post, i) => (
                <InstagramEmbed key={post.url} url={post.url} account={post.account} index={i} />
              ))}
            </div>
          </div>

          {/* scroll hint */}
          <motion.p
            className="text-center font-bold text-xs text-muted-foreground uppercase tracking-widest mt-4"
            initial={{ opacity: 0 }}
            animate={isIgInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            ← Scroll untuk lihat lebih banyak →
          </motion.p>
        </div>
      </div>
    </section>
  );
}
