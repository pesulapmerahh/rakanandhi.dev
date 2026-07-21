import Image from "next/image";
import Link from "next/link";
import { PrintButton } from "../cv/print-button";
import { InstagramGrid } from "./instagram-grid";

// ─── Personal / Contact ───────────────────────────────────────────
const personal = {
  name: "Raka Nandhi Rizaldi",
  email: "raka.rizaldi@proton.me",
  github: "github.com/pesulapmerahh",
  instagram: "@rzl.r4ka",
  linkedin: "linkedin.com/in/raka-nandhi-rizaldi-751b36412",
  website: "raka-rizaldi.netlify.app",
};

// ─── Accent colors ────────────────────────────────
const accentColors = [
  { bg: "#E7FA00", fg: "#000" }, // Neon Yellow
  { bg: "#00D4FF", fg: "#000" }, // Electric Blue
  { bg: "#FF2D78", fg: "#fff" }, // Hot Pink
  { bg: "#39FF14", fg: "#000" }, // Lime
];

function getColor(index: number) {
  return accentColors[index % accentColors.length];
}

export default function PortfolioFotoPage() {
  return (
    <>
      {/* ── Screen-only toolbar ─────────────────────────────────── */}
      <div
        className="print:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 border-b-[3px] border-black bg-[#E7FA00]"
      >
        <Link
          href="/"
          className="font-bold text-sm uppercase tracking-widest border-[2px] border-black px-4 py-1.5 hover:bg-black hover:text-[#E7FA00] transition-colors"
        >
          ← Kembali ke Portfolio
        </Link>
        <span className="font-black text-xs uppercase tracking-widest">Portfolio Visual — Raka Nandhi Rizaldi</span>
        <PrintButton />
      </div>

      {/* ── Page Body ─────────────────────────────────────────────── */}
      <main
        id="portfolio-foto-page"
        className="print:m-0 print:p-0 mt-14 print:mt-0"
        style={{
          fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif",
          background: "#fff",
          color: "#000",
          maxWidth: "210mm",
          margin: "0 auto",
          padding: "10mm 12mm",
          boxSizing: "border-box",
          fontSize: "8.5pt",
          lineHeight: 1.45,
        }}
      >
        {/* ══ HEADER ════════════════════════════════════════════ */}
        <header
          style={{
            borderBottom: "4px solid #000",
            paddingBottom: "8px",
            marginBottom: "12px",
            background: "#E7FA00",
            padding: "10px 14px",
            boxShadow: "4px 4px 0 #000",
          }}
        >
          <h1
            style={{
              fontWeight: 900,
              fontSize: "24pt",
              lineHeight: 1,
              letterSpacing: "-0.5px",
              marginBottom: 4,
              textTransform: "uppercase",
            }}
          >
            {personal.name}
          </h1>
          <p
            style={{
              fontWeight: 900,
              fontSize: "12pt",
              marginBottom: 6,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: "#333"
            }}
          >
            Portfolio Visual
          </p>
          {/* Contact row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "4px 12px",
              fontSize: "8pt",
              fontWeight: 700,
            }}
          >
            <span>✉ {personal.email}</span>
            <span>⌥ {personal.github}</span>
            <span>◈ {personal.instagram}</span>
            <span>in {personal.linkedin}</span>
          </div>
        </header>

        {/* ══ GRID KARYA ════════════════════════════════════════ */}
        <InstagramGrid />

        {/* ══ FOOTER ════════════════════════════════════════════ */}
        <footer
          style={{
            borderTop: "4px solid #000",
            paddingTop: "6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#000",
            padding: "6px 10px",
            marginTop: "auto",
            breakInside: "avoid",
          }}
        >
          <p style={{ fontWeight: 900, fontSize: "7pt", color: "#E7FA00", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Full Portfolio & Karya Lengkap:
          </p>
          <span
            style={{
              background: "#E7FA00",
              border: "2px solid #000",
              padding: "1px 8px",
              fontWeight: 900,
              fontSize: "8.5pt",
              letterSpacing: "0.03em",
              boxShadow: "2px 2px 0 #E7FA00",
              color: "#000",
            }}
          >
            🌐 {personal.website}
          </span>
        </footer>
      </main>

      {/* ── Print styles ──────────────────────────────────────── */}
      <style>{`
        @page {
          size: A4 portrait;
          margin: 0;
        }
        @media print {
          html, body {
            margin: 0;
            padding: 0;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          #portfolio-foto-page {
            margin: 0 !important;
            padding: 10mm 12mm !important;
            max-width: 100% !important;
            width: 210mm !important;
          }
        }
      `}</style>
    </>
  );
}
