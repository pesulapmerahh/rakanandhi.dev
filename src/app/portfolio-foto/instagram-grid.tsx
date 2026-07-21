"use client";

import * as React from "react";

// Custom Instagram SVG since lucide-react removed brand icons
function InstagramIcon({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: 16, height: 16, flexShrink: 0, color: "#FF2D78", ...style }}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// Instagram posts from @rzl.r4ka and @evictus.entertainment
const instagramPosts = [
  { url: "https://www.instagram.com/p/DQP8i9fk-dZ/", account: "@rzl.r4ka", label: "Post 1" },
  { url: "https://www.instagram.com/p/DNt1Y8y5Gaf/", account: "@rzl.r4ka", label: "Post 2" },
  { url: "https://www.instagram.com/p/DOBDo3Oko1c/", account: "@rzl.r4ka", label: "Post 3" },
  { url: "https://www.instagram.com/p/DL_2c1hBiPH/", account: "@rzl.r4ka", label: "Post 4" },
  { url: "https://www.instagram.com/p/DKtg_LwyXef/", account: "@rzl.r4ka", label: "Post 5" },
  { url: "https://www.instagram.com/p/DJRf2BGSiwd/", account: "@rzl.r4ka", label: "Post 6" },
  { url: "https://www.instagram.com/p/DIOVFXBzkmB/", account: "@evictus.entertainment", label: "Post 1" },
  { url: "https://www.instagram.com/p/DGQXqYyTm8I/", account: "@evictus.entertainment", label: "Post 2" },
  { url: "https://www.instagram.com/p/DFT4p2jTKym/", account: "@evictus.entertainment", label: "Post 3" },
  { url: "https://www.instagram.com/p/DDBgCPMTecz/", account: "@evictus.entertainment", label: "Post 4" },
  { url: "https://www.instagram.com/p/DAxKM0OvVIA/", account: "@evictus.entertainment", label: "Post 5" },
  { url: "https://www.instagram.com/p/C-SHPxPpkEo/", account: "@evictus.entertainment", label: "Post 6" },
];

// Accent color cycle for print cards
const accentColors = [
  { bg: "#E7FA00", fg: "#000" },
  { bg: "#00D4FF", fg: "#000" },
  { bg: "#FF2D78", fg: "#fff" },
  { bg: "#39FF14", fg: "#000" },
];

function InstagramEmbedLoader() {
  React.useEffect(() => {
    if (document.getElementById("instagram-embed-script")) {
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

function InstagramEmbed({ url, account, index }: { url: string; account: string; index: number }) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const postId = url.match(/\/(p|reel)\/([A-Za-z0-9_-]+)/)?.[2] ?? "";
  const accent = accentColors[index % accentColors.length];

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="ig-card-outer" style={{ marginBottom: "16px" }}>
      {/* ── SCREEN version: Live embed ─────────────────────────── */}
      <div className="ig-screen-embed" style={{ position: "relative" }}>
        {/* neo-brutal offset shadow */}
        <div style={{
          position: "absolute", top: -3, left: -3,
          width: "100%", height: "100%",
          background: "#E7FA00", border: "2px solid #000", zIndex: 0,
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1, border: "2px solid #000", background: "#fff", overflow: "hidden" }}>
          {/* account badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderBottom: "2px solid #000", background: "#fff" }}>
            <InstagramIcon />
            <span style={{ fontWeight: 900, fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em" }}>{account}</span>
          </div>
          {/* skeleton */}
          {!isLoaded && (
            <div style={{ background: "#f0f0f0", minHeight: 400, padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ height: 260, background: "#e0e0e0" }} />
              <div style={{ height: 10, background: "#e0e0e0", width: "75%" }} />
              <div style={{ height: 10, background: "#e0e0e0", width: "50%" }} />
              <div style={{ height: 32, background: "#e0e0e0", width: "100%", marginTop: "auto", border: "2px solid #000" }} />
            </div>
          )}
          {/* embed */}
          <div
            className="ig-embed-wrapper"
            data-post-id={postId}
            data-post-url={url}
            style={{ minHeight: isLoaded ? 400 : 0, display: isLoaded ? "block" : "none" }}
          >
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={`${url}?utm_source=ig_embed&utm_campaign=loading`}
              data-instgrm-version="14"
              style={{ background: "#FFF", border: 0, margin: 0, padding: 0, width: "100%" }}
            />
          </div>
        </div>
      </div>

      {/* ── PRINT version: Static card (hidden on screen) ────────── */}
      <div className="ig-print-card" style={{
        border: "3px solid #000",
        background: "#fff",
        display: "none",           /* shown only via @media print below */
        breakInside: "avoid",
        pageBreakInside: "avoid",
        padding: 0,
        boxShadow: "4px 4px 0 #000",
        overflow: "hidden",
      }}>
        {/* colored top strip */}
        <div style={{ background: accent.bg, borderBottom: "3px solid #000", padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <InstagramIcon style={{ color: accent.fg === "#fff" ? "#fff" : "#000" }} />
            <span style={{ fontWeight: 900, fontSize: "9pt", textTransform: "uppercase", letterSpacing: "0.08em", color: accent.fg }}>{account}</span>
          </div>
          <span style={{ fontWeight: 900, fontSize: "8pt", color: accent.fg, background: accent.fg === "#fff" ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.1)", padding: "2px 8px", border: `1.5px solid ${accent.fg === "#fff" ? "rgba(255,255,255,0.5)" : "#000"}` }}>
            {label(index)}
          </span>
        </div>
        {/* large post number */}
        <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontWeight: 900, fontSize: "22pt", lineHeight: 1, color: "#000", letterSpacing: "-1px" }}>
            POST #{index + 1}
          </div>
          <p style={{ fontWeight: 700, fontSize: "7.5pt", color: "#444", wordBreak: "break-all" }}>
            🔗 {url}
          </p>
          <p style={{ fontWeight: 600, fontSize: "7pt", color: "#777", marginTop: 2 }}>
            Scan atau ketik URL di atas untuk melihat foto aslinya di Instagram.
          </p>
        </div>
      </div>
    </div>
  );
}

function label(idx: number) {
  const rzlCount = instagramPosts.filter(p => p.account === "@rzl.r4ka").length;
  if (idx < rzlCount) return `rzl.r4ka #${idx + 1}`;
  return `evictus #${idx - rzlCount + 1}`;
}

export function InstagramGrid() {
  return (
    <>
      <InstagramEmbedLoader />

      {/* CSS: swap screen↔print cards */}
      <style>{`
        @media print {
          .ig-screen-embed { display: none !important; }
          .ig-print-card   { display: block !important; }
          .ig-card-outer   {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
            margin-bottom: 10px !important;
          }
          .ig-print-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>

      <div
        className="ig-print-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
          marginBottom: "12px",
        }}
      >
        {instagramPosts.map((post, idx) => (
          <InstagramEmbed key={post.url} url={post.url} account={post.account} index={idx} />
        ))}
      </div>
    </>
  );
}
