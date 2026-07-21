import type { ComponentType } from "react";

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  link?: string;
  type: "experience" | "competition" | "award";
  highlights: string[];
}

export interface Achievement {
  id: string;
  title: string;
  org: string;
  period: string;
  iconName: "trophy" | "code2" | "camera" | "award" | "book-open";
  accent: string;
  tags: string[];
  rotate: string;
}

export interface CreativeWork {
  id: string;
  source: "rzl.r4ka" | "evictus.entertainment";
  imageUrl: string;
  linkUrl: string;
  alt: string;
  category: string;
  title: string;
  year: string;
  format: "Photo" | "Video" | "Design";
  featured?: boolean;
}

export interface Project {
  id: string;
  title: string;
  role: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  imagePath: string;
}
