import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CV — Raka Nandhi Rizaldi",
  description:
    "Curriculum Vitae Raka Nandhi Rizaldi — Web Developer, UI/UX Designer, Photographer & Videographer dari Kediri, Jawa Timur.",
  robots: { index: false, follow: false },
};

export default function CvLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="cv-root">
      {/* Hide site-wide chrome (cursor, floating bar) on /cv */}
      <style>{`
        .cv-root ~ * { display: none !important; }
        body { cursor: auto !important; background: #fff !important; color: #000 !important; }
        .cursor-dot, .cursor-ring { display: none !important; }
      `}</style>
      {children}
    </div>
  );
}
