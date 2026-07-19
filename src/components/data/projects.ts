import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "mtsn2-kediri",
    title: "Rebuild Website MTsN 2 Kota Kediri",
    role: "Team Lead & Frontend Engineer",
    description: "Memimpin tim untuk mendesain ulang dan membangun website resmi MTsN 2 Kota Kediri, meningkatkan performa, aksesibilitas, dan tampilan secara keseluruhan agar lebih modern.",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://mtsn2kotakediri.sch.id",
    imagePath: "/images/projects/mtsn2.png",
  },
  {
    id: "snapfx-studio",
    title: "SnapFX Studio",
    role: "Fullstack Developer / Creator",
    description: "Platform kreatif yang menggabungkan elemen visual dan fungsional. Proyek ini memamerkan keahlian dalam membangun antarmuka yang dinamis dan berfokus pada user experience.",
    techStack: ["React", "Next.js", "Tailwind CSS", "Shadcn/UI"],
    liveUrl: "https://snapfx-studio.vercel.app",
    githubUrl: "https://github.com/pesulapmerahh/snapfx-studio",
    imagePath: "/images/projects/snapfx.png",
  }
];
