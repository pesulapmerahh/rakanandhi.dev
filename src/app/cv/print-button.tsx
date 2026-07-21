"use client";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="font-black text-sm uppercase tracking-widest border-[3px] border-black px-6 py-1.5 bg-black text-[#E7FA00] hover:bg-[#FF2D78] hover:border-[#FF2D78] hover:text-white transition-colors cursor-pointer"
    >
      Download PDF ↓
    </button>
  );
}
