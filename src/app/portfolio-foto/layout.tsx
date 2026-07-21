import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio Visual — Raka Nandhi Rizaldi",
  description: "Portfolio Karya Visual Raka Nandhi Rizaldi — Photographer, Videographer, dan Designer.",
  robots: { index: false, follow: false },
};

export default function PortfolioFotoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="portfolio-foto-root">
      {/* Hide site-wide chrome (cursor, floating bar) on /portfolio-foto */}
      <style>{`
        .portfolio-foto-root ~ * { display: none !important; }
        body { cursor: auto !important; background: #fff !important; color: #000 !important; }
        .cursor-dot, .cursor-ring { display: none !important; }
      `}</style>
      {children}
    </div>
  );
}
