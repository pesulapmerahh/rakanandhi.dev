import type { Achievement } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "iik-science",
    title: "Juara Harapan 1",
    org: "Science Competition — IIK Bhakti Wiyata Nasional",
    period: "2023",
    iconName: "trophy",
    accent: "bg-neon text-black",
    tags: ["Sains", "Fisika", "Biologi", "Nasional"],
    rotate: "-1deg",
  },
  {
    id: "vibecoding",
    title: "Peserta JuaraVibeCoding 2026",
    org: "Google LLC",
    period: "2026",
    iconName: "code2",
    accent: "bg-electric-blue text-black",
    tags: ["AI-Assisted Coding", "Product Mindset", "Google"],
    rotate: "1.5deg",
  },
  {
    id: "dokumentasi",
    title: "Koordinator Sie Dokumentasi",
    org: "MTsN 2 Kota Kediri",
    period: "2024 - 2025",
    iconName: "camera",
    accent: "bg-hot-pink text-white",
    tags: ["Koordinasi Tim", "Foto", "Video", "Dokumentasi"],
    rotate: "-2deg",
  },
  {
    id: "genzverse",
    title: "Peserta Bidang Fotografi",
    org: "GenZVerse School Contest XVII",
    period: "2025",
    iconName: "award",
    accent: "bg-lime text-black",
    tags: ["Fotografi", "Kompetisi Pelajar", "Karya Visual"],
    rotate: "1deg",
  },
];
