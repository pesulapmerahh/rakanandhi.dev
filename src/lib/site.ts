export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export const personName = "Raka Nandhi Rizaldi";

export const siteProfile = {
  name: personName,
  title: "Raka Nandhi Rizaldi | Portfolio",
  headline: "Software Engineer, UI/UX Designer, Photographer, and Videographer in Kediri, Indonesia",
  description:
    "Portfolio Raka Nandhi Rizaldi, pelajar kreatif dari Kediri, Jawa Timur, Indonesia yang membangun website, UI/UX, fotografi, videografi, dan karya visual neo-brutalism.",
  location: "Kediri, Jawa Timur, Indonesia",
  email: "raka.rizaldi@proton.me",
  instagram: "https://instagram.com/rzl.r4ka",
  github: "https://github.com/pesulapmerahh",
  linkedin: "https://www.linkedin.com/in/raka-nandhi-rizaldi-751b36412/",
  evictus: "https://instagram.com/evictus.entertainment",
  keywords: [
    "Raka Nandhi Rizaldi",
    "portfolio Raka Nandhi Rizaldi",
    "software engineer Kediri",
    "UI UX designer Kediri",
    "photographer Kediri",
    "videographer Kediri",
    "pelajar kreatif Indonesia",
    "neo brutalism portfolio",
    "JuaraVibeCoding 2026",
    "IIK Bhakti Wiyata Science Competition",
    "MTsN 2 Kota Kediri",
  ],
};

export const absoluteUrl = (path = "/") =>
  path.startsWith("http") ? path : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
