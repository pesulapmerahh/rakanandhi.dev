import Image from "next/image";
import Link from "next/link";
import { achievements } from "@/components/data/achievements";
import { experiences } from "@/components/data/experiences";
import { projects } from "@/components/data/projects";
import { PrintButton } from "./print-button";

// ─── Personal / Contact ───────────────────────────────────────────
const personal = {
  name: "Raka Nandhi Rizaldi",
  class: "Kelas X6",
  school: "MAN 2 Kota Kediri",
  originSchool: "MTsN 2 Kota Kediri",
  address: "Jl. Tosaren II No.42 RT 17 RW 06, Tosaren, Kec. Pesantren, Kabupaten Kediri, Jawa Timur 64133",
  phone: "081330231551",
  email: "raka.rizaldi@proton.me",
  github: "github.com/pesulapmerahh",
  instagram: "@rzl.r4ka",
  linkedin: "linkedin.com/in/raka-nandhi-rizaldi-751b36412",
  website: "raka-rizaldi.netlify.app",
};

// ─── Skills ───────────────────────────────────────────────────────
const skillGroups = [
  {
    label: "Vibe Coding & Web",
    color: "#E7FA00",
    tags: ["React / Next.js", "TypeScript", "Tailwind CSS", "UI/UX Design", "Vibe Coding", "AI-Assisted Dev"],
  },
  {
    label: "Photo & Video",
    color: "#39FF14",
    tags: ["Photography", "Videography", "Photo Editing", "Video Editing", "CapCut", "Lightroom Mobile"],
  },
];

// ─── Accent colors per achievement ────────────────────────────────
const accentBgMap: Record<string, string> = {
  "bg-neon text-black": "#E7FA00",
  "bg-electric-blue text-black": "#00D4FF",
  "bg-hot-pink text-white": "#FF2D78",
  "bg-lime text-black": "#39FF14",
};
const accentFgMap: Record<string, string> = {
  "bg-neon text-black": "#000",
  "bg-electric-blue text-black": "#000",
  "bg-hot-pink text-white": "#fff",
  "bg-lime text-black": "#000",
};

function getBg(accent: string) {
  return accentBgMap[accent] ?? "#E7FA00";
}
function getFg(accent: string) {
  return accentFgMap[accent] ?? "#000";
}

export default function CvPage() {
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
        <span className="font-black text-xs uppercase tracking-widest">CV — Raka Nandhi Rizaldi</span>
        <PrintButton />
      </div>

      {/* ── CV Body ─────────────────────────────────────────────── */}
      <main
        id="cv-page"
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
            display: "grid",
            gridTemplateColumns: "72px 1fr",
            gap: "10px",
            borderBottom: "4px solid #000",
            paddingBottom: "8px",
            marginBottom: "8px",
            background: "#E7FA00",
            padding: "10px",
            boxShadow: "4px 4px 0 #000",
          }}
        >
          {/* Photo */}
          <div
            style={{
              width: 72,
              height: 72,
              border: "3px solid #000",
              overflow: "hidden",
              flexShrink: 0,
              imageRendering: "pixelated",
            }}
          >
            <Image
              src="/images/profile-pfp.png"
              alt="Raka Nandhi Rizaldi"
              width={72}
              height={72}
              style={{ width: 72, height: 72, objectFit: "cover", imageRendering: "pixelated" }}
              priority
            />
          </div>

          {/* Name + meta */}
          <div>
            <h1
              style={{
                fontWeight: 900,
                fontSize: "20pt",
                lineHeight: 1,
                letterSpacing: "-0.5px",
                marginBottom: 2,
                textTransform: "uppercase",
              }}
            >
              {personal.name}
            </h1>
            <p style={{ fontWeight: 700, fontSize: "8pt", marginBottom: 4 }}>
              {personal.class} &nbsp;·&nbsp; {personal.school}
              <span style={{ fontSize: "7pt", fontWeight: 600, color: "#555", marginLeft: 6 }}>
                (Asal: {personal.originSchool})
              </span>
            </p>
            <p style={{ fontSize: "7.5pt", fontWeight: 600, marginBottom: 5 }}>
              {personal.address}
            </p>
            {/* Contact row */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "4px 10px",
                fontSize: "7pt",
                fontWeight: 700,
              }}
            >
              <span>☎ {personal.phone}</span>
              <span>✉ {personal.email}</span>
              <span>⌥ {personal.github}</span>
              <span>◈ {personal.instagram}</span>
              <span>in {personal.linkedin}</span>
            </div>
          </div>
        </header>

        {/* ══ ROW 1: ABOUT + SKILLS ════════════════════════════ */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
            marginBottom: "8px",
          }}
        >
          {/* ABOUT */}
          <section>
            <SectionLabel text="ABOUT" color="#FF2D78" textColor="#fff" />
            <div
              style={{
                border: "2px solid #000",
                padding: "6px 8px",
                fontSize: "7.5pt",
                fontWeight: 600,
                lineHeight: 1.5,
                marginTop: 4,
              }}
            >
              <p style={{ marginBottom: 4 }}>
                Saya adalah pelajar yang menekuni{" "}
                <strong>fotografi, videografi</strong>, serta{" "}
                <strong>pengembangan web</strong>.
              </p>
              <p>
                Berbasis di Kediri, Jawa Timur. Membangun portfolio digital, UI/UX, dan
                visual storytelling dengan gaya neo-brutal yang tegas dan mudah diingat.
                Percaya bahwa <strong>detail, performa, dan konsistensi</strong> adalah
                fondasi dari setiap proyek berkualitas.
              </p>
            </div>
          </section>

          {/* SKILLS */}
          <section>
            <SectionLabel text="SKILLS" color="#00D4FF" textColor="#000" />
            <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 4 }}>
              {skillGroups.map((g) => (
                <div
                  key={g.label}
                  style={{
                    border: "2px solid #000",
                    padding: "4px 7px",
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      background: g.color,
                      border: "1.5px solid #000",
                      padding: "0 5px",
                      fontWeight: 900,
                      fontSize: "6pt",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      marginBottom: 4,
                    }}
                  >
                    {g.label}
                  </span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 4px" }}>
                    {g.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          border: "1.5px solid #000",
                          padding: "0 4px",
                          fontSize: "6.5pt",
                          fontWeight: 700,
                          textTransform: "uppercase",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ══ EXPERIENCE ═══════════════════════════════════════ */}
        <section style={{ marginBottom: "8px" }}>
          <SectionLabel text="WORK EXPERIENCE" color="#000" textColor="#E7FA00" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "6px",
              marginTop: 4,
            }}
          >
            {experiences.map((exp) => (
              <div
                key={exp.id}
                style={{
                  border: "2px solid #000",
                  padding: "5px 7px",
                  boxShadow: "2px 2px 0 #000",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 2,
                  }}
                >
                  <span
                    style={{
                      background: "#E7FA00",
                      border: "1.5px solid #000",
                      padding: "0 4px",
                      fontSize: "5.5pt",
                      fontWeight: 900,
                      textTransform: "uppercase",
                    }}
                  >
                    {exp.period}
                  </span>
                </div>
                <p style={{ fontWeight: 900, fontSize: "8pt", lineHeight: 1.2, marginBottom: 1 }}>
                  {exp.role}
                </p>
                <p
                  style={{
                    fontWeight: 700,
                    fontSize: "7pt",
                    color: "#555",
                    borderBottom: "1.5px solid #000",
                    paddingBottom: 2,
                    marginBottom: 3,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  {exp.organization}
                </p>
                <p style={{ fontSize: "6.5pt", fontWeight: 600, lineHeight: 1.4 }}>
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ══ ROW 2: PROJECTS + ACHIEVEMENTS ══════════════════ */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
            marginBottom: "8px",
          }}
        >
          {/* PROJECTS */}
          <section>
            <SectionLabel text="PROJECTS" color="#FF2D78" textColor="#fff" />
            <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 4 }}>
              {projects.map((p) => (
                <div
                  key={p.id}
                  style={{
                    border: "2px solid #000",
                    padding: "5px 7px",
                    boxShadow: "2px 2px 0 #000",
                  }}
                >
                  <p style={{ fontWeight: 900, fontSize: "8pt", lineHeight: 1.2, marginBottom: 1 }}>
                    {p.title}
                  </p>
                  <p style={{ fontWeight: 700, fontSize: "7pt", color: "#555", marginBottom: 2 }}>
                    {p.role}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 3px", marginBottom: 2 }}>
                    {p.techStack.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: "#E7FA00",
                          border: "1.5px solid #000",
                          padding: "0 4px",
                          fontSize: "6pt",
                          fontWeight: 700,
                          textTransform: "uppercase",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.liveUrl && (
                    <p style={{ fontSize: "6pt", fontWeight: 700, color: "#333" }}>
                      🌐 {p.liveUrl}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* ACHIEVEMENTS */}
          <section>
            <SectionLabel text="ACHIEVEMENTS" color="#39FF14" textColor="#000" />
            <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 3 }}>
              {achievements.map((a) => (
                <div
                  key={a.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "6px 1fr",
                    gap: "5px",
                    alignItems: "start",
                    border: "1.5px solid #000",
                    padding: "4px 6px",
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      background: getBg(a.accent),
                      border: "1.5px solid #000",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <div>
                    <p style={{ fontWeight: 900, fontSize: "7.5pt", lineHeight: 1.2 }}>
                      {a.title}
                    </p>
                    <p style={{ fontSize: "6.5pt", fontWeight: 600, color: "#555" }}>
                      {a.org} &nbsp;·&nbsp; {a.period}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 3px", marginTop: 2 }}>
                      {a.tags.map((t) => (
                        <span
                          key={t}
                          style={{
                            background: getBg(a.accent),
                            color: getFg(a.accent),
                            border: "1px solid #000",
                            padding: "0 3px",
                            fontSize: "5.5pt",
                            fontWeight: 700,
                            textTransform: "uppercase",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ══ PHOTO & VIDEO ════════════════════════════════════ */}
        <section style={{ marginBottom: "8px" }}>
          <SectionLabel text="PHOTO & VIDEO" color="#00D4FF" textColor="#000" />
          <div
            style={{
              border: "2px solid #000",
              padding: "6px 10px",
              marginTop: 4,
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
            }}
          >
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 900, fontSize: "8pt", marginBottom: 2 }}>
                Freelance Photo & Videographer &nbsp;
                <span
                  style={{
                    background: "#E7FA00",
                    border: "1.5px solid #000",
                    padding: "0 5px",
                    fontSize: "6pt",
                    fontWeight: 900,
                    textTransform: "uppercase",
                    verticalAlign: "middle",
                  }}
                >
                  2024 – Sekarang
                </span>
              </p>
              <p style={{ fontSize: "7pt", fontWeight: 600, lineHeight: 1.45 }}>
                Menyediakan layanan dokumentasi foto dan video untuk berbagai acara (event, cinematic, portrait).
                Foto & karya tersedia di Instagram <strong>@rzl.r4ka</strong> dan <strong>@evictus.entertainment</strong>.
                Lihat galeri lengkap di website portfolio.
              </p>
            </div>
            <div
              style={{
                border: "2px solid #000",
                padding: "3px 8px",
                background: "#FF2D78",
                color: "#fff",
                fontWeight: 900,
                fontSize: "6.5pt",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Foto · Video · Edit
            </div>
          </div>
        </section>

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
            marginTop: 2,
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
            }}
          >
            🌐 {personal.website}
          </span>
          <p style={{ fontWeight: 700, fontSize: "6.5pt", color: "#888", fontStyle: "italic" }}>
            CV ini dibuat dengan Next.js — {new Date().getFullYear()}
          </p>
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
          #cv-page {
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

// ─── Helper Component ──────────────────────────────────────────────
function SectionLabel({
  text,
  color,
  textColor,
}: {
  text: string;
  color: string;
  textColor: string;
}) {
  return (
    <div
      style={{
        background: color,
        color: textColor,
        display: "inline-block",
        padding: "1px 8px",
        fontWeight: 900,
        fontSize: "7pt",
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        border: "2px solid #000",
        boxShadow: "2px 2px 0 #000",
        marginBottom: 1,
      }}
    >
      {text}
    </div>
  );
}
